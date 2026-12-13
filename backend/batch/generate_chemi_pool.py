#!/usr/bin/env python3
"""
chemi_module_pool 배치 생성기 — 사주 × MBTI 케미 토크

운영 중 LLM 호출 0원 구조를 위한 사전 생성 도구.
- 조합은 사람 수가 아니라 '하늘과 유형'이 정하므로 풀 크기가 고정된다.
- OpenAI Batch API(50% 할인)로 1회 500~1,500원 수준에서 전체 풀을 만든다.

사용법
  # 1) 계획만 뽑아보기 (API 키 불필요)
  python generate_chemi_pool.py --plan full --dry-run

  # 2) 토큰/원가 추정
  python generate_chemi_pool.py --plan full --estimate

  # 3) 실제 제출 (OPENAI_API_KEY 필요)
  python generate_chemi_pool.py --plan full --submit

  # 4) 상태 확인 + 결과 내려받기
  python generate_chemi_pool.py --poll batch_abc123

  # 5) 결과 검수 후 DB 적재용 파일 생성
  python generate_chemi_pool.py --ingest out/batch_abc123.jsonl --out out/chemi_pool.jsonl

  # 6) Supabase 적재 (psql)
  #    psql "$DATABASE_URL" -c "\\copy chemi_module_pool(module_type,combo_axis,combo_key,archetype,tone_key,situation,score_hint,headline,payload,locale,prompt_version,model,qa_status) FROM 'out/chemi_pool.csv' CSV HEADER"

  # 7) 검수 후 live 전환
  #    update chemi_module_pool set qa_status='live' where prompt_version='p1' and qa_status='draft';
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import sys
from datetime import datetime, timezone
from itertools import product
from pathlib import Path

BASE = Path(__file__).resolve().parent
PROMPT_DIR = BASE / "prompts"
OUT_DIR = BASE / "out"

# ---------------------------------------------------------------------------
# 조합 축 정의 (앱 src/core/scoring.js, src/content/archetype.js와 동일한 키 체계)
# ---------------------------------------------------------------------------
STEMS = [
    ("갑", "목"), ("을", "목"), ("병", "화"), ("정", "화"), ("무", "토"),
    ("기", "토"), ("경", "금"), ("신", "금"), ("임", "수"), ("계", "수"),
]
MBTI = [
    "ISTJ", "ISFJ", "INFJ", "INTJ", "ISTP", "ISFP", "INFP", "INTP",
    "ESTP", "ESFP", "ENFP", "ENTP", "ESTJ", "ESFJ", "ENFJ", "ENTJ",
]
ARCHETYPES = ["bond", "magnet", "spark", "mirror", "comfy", "rival", "pushpull", "tension", "clash"]
TONES = ["same", "interpreter", "speed", "battery", "interest", "alien"]
SITUATIONS = ["usual", "fight", "closer"]

ELEMENTS = ["목", "화", "토", "금", "수"]
GENERATES = {"목": "화", "화": "토", "토": "금", "금": "수", "수": "목"}
CONTROLS = {"목": "토", "토": "수", "수": "화", "화": "금", "금": "목"}
BRANCH_RELATIONS = ["육합", "삼합", "무관", "충", "형", "파해"]
DAILY_TONES = ["설렘", "편안", "긴장", "정리"]
DAILY_RELATIONS = ["상생", "비화", "상극", "합", "충", "무관"]
SCENES = ["카톡", "약속", "연애", "업무", "여행", "회식", "돈", "가족", "친구", "갈등"]
AXIS_CONFLICTS = ["TF", "JP", "EI", "NS"]

FULL_PLAN = {
    "self_pattern": len(STEMS) * len(MBTI),                      # 160
    "pair_core": 30 * 16 * 2,                                    # 960 (usual, closer)
    "pair_conflict": 30 * 16,                                    # 480 (fight)
    "pair_daily": 60 * len(DAILY_RELATIONS) * len(DAILY_TONES),  # 1440
    "lens_translation": 10 * len(AXIS_CONFLICTS) * len(SCENES),   # 400
}

# 모델별 Batch 단가 (USD / 1M tokens, 2026-11 기준 공개가의 50% 적용)
PRICING = {
    "gpt-4o-mini": {"in": 0.075, "out": 0.30},
    "gpt-5-nano": {"in": 0.025, "out": 0.20},
    "gpt-5.4-nano": {"in": 0.10, "out": 0.625},
    "gemini-3.5-flash-lite": {"in": 0.15, "out": 1.25},
}
TOKENS_PER_ITEM = {"self_pattern": (95, 210), "pair_core": (105, 300),
                   "pair_conflict": (105, 300), "pair_daily": (95, 240), "lens_translation": (90, 260)}

FORBIDDEN = ["간지", "십성", "정관", "편관", "정재", "편재", "용신", "희신", "기신",
             "대박", "운명적", "100%", "!", "성향입니다", "우주가"]


# ---------------------------------------------------------------------------
# 조합 생성
# ---------------------------------------------------------------------------
def relation_keys():
    """일간 오행 관계 5 × 일지 관계 6 = 30개 뼈대 키."""
    keys = []
    for a, b in [("목", "화"), ("화", "토"), ("토", "금"), ("금", "수"), ("수", "목")]:
        keys.append({"key": f"생_{a}{b}", "relation": "상생", "element_a": a, "element_b": b})
    for a in ELEMENTS:
        keys.append({"key": f"비_{a}{a}", "relation": "비화", "element_a": a, "element_b": a})
    for a, b in [("목", "토"), ("토", "수"), ("수", "화"), ("화", "금"), ("금", "목")]:
        keys.append({"key": f"극_{a}{b}", "relation": "상극", "element_a": a, "element_b": b})
    out = []
    for rel in keys:
        for br in BRANCH_RELATIONS:
            out.append({**rel, "key": f"{rel['key']}__{br}", "branch_relation": br})
    return out[:30]


def axis_combos():
    """MBTI 4축의 같음/다름 조합 16가지."""
    combos = []
    for bits in product(["same", "diff"], repeat=4):
        combos.append({k: v for k, v in zip(["EI", "NS", "TF", "JP"], bits)})
    return combos


def archetype_for(relation, branch_relation):
    if relation == "상생":
        return "bond" if branch_relation in ("육합", "삼합") else "spark" if branch_relation in ("충", "형", "파해") else "magnet"
    if relation == "비화":
        return "mirror" if branch_relation in ("육합", "삼합") else "rival" if branch_relation in ("충", "형", "파해") else "comfy"
    return "pushpull" if branch_relation in ("육합", "삼합") else "clash" if branch_relation in ("충", "형", "파해") else "tension"


def tone_for(combo):
    if all(v == "same" for v in combo.values()):
        return "same"
    if sum(v == "diff" for v in combo.values()) >= 3 or (combo["TF"] == "diff" and combo["JP"] == "diff"):
        return "alien"
    if combo["TF"] == "diff":
        return "interpreter"
    if combo["JP"] == "diff":
        return "speed"
    if combo["EI"] == "diff":
        return "battery"
    return "interest"


def build_items(plan: str) -> list[dict]:
    items: list[dict] = []

    # 1) self_pattern : 일간 10 × MBTI 16
    for stem, element in STEMS:
        for mbti in MBTI:
            items.append({
                "task": "self_pattern",
                "item": {"day_stem": stem, "day_element": element, "mbti": mbti},
                "combo_key": f"{stem}_{mbti}",
                "situation": "none",
            })

    # 2) pair_core / pair_conflict : 뼈대 30 × 톤 16 × 상황
    rels = relation_keys()
    for rel, combo in product(rels, axis_combos()):
        tone = tone_for(combo)
        arch = archetype_for(rel["relation"], rel["branch_relation"])
        for situation in SITUATIONS:
            task = "pair_conflict" if situation == "fight" else "pair_core"
            if plan == "mvp" and situation == "closer" and task == "pair_core":
                pass  # mvp도 세 상황 모두 생성
            items.append({
                "task": task,
                "item": {
                    "archetype": arch,
                    "tone_key": tone,
                    "situation": situation,
                    "element_a": rel["element_a"],
                    "element_b": rel["element_b"],
                    "relation": f"{rel['relation']} + {rel['branch_relation']}",
                },
                "combo_key": f"{arch}__{tone}__{situation}",
                "archetype": arch,
                "tone_key": tone,
                "situation": situation,
                "axis_meta": {"relation": rel["relation"], "branch_relation": rel["branch_relation"]},
            })

    # 3) pair_daily : 일진 60 × 원국 관계 6 × 관계톤 4
    for idx in range(1, 61):
        for rel in DAILY_RELATIONS:
            for tone in DAILY_TONES:
                items.append({
                    "task": "pair_daily",
                    "item": {
                        "iljin_index": idx,
                        "relation": rel,
                        "tone": tone,
                        "element": ELEMENTS[(idx - 1) % 5],
                    },
                    "combo_key": f"{idx:02d}__{rel}__{tone}",
                    "situation": "none",
                })

    # 4) lens_translation : 오행 충돌 10 × MBTI 축 충돌 4 × 생활 장면 10
    conflicts = []
    for a, b in CONTROLS.items():
        conflicts.append((a, b))   # a가 b를 극함
        conflicts.append((b, a))   # 반대 방향
    for (a, b), axis, scene in product(conflicts, AXIS_CONFLICTS, SCENES):
        items.append({
            "task": "lens_translation",
            "item": {"archetype": "tension", "tone_key": TONES[AXIS_CONFLICTS.index(axis) % len(TONES)],
                     "element_a": a, "element_b": b, "relation": f"상극 + {axis} 충돌", "scene": scene},
            "combo_key": f"{a}{b}__{axis}__{scene}",
            "situation": "none",
            "axis_meta": {"conflict": axis, "scene": scene},
        })

    # plan 축소: mvp는 앱이 실제 조회하는 축(뼈대 9 × 톤 6 × 상황 3)만 + 일진/렌즈 샘플 축소
    if plan == "mvp":
        keep = []
        seen = set()
        for it in items:
            if it["task"] in ("pair_core", "pair_conflict"):
                key = (it["archetype"], it["tone_key"], it["situation"])
                if key in seen:
                    continue
                seen.add(key)
                keep.append(it)
            elif it["task"] == "pair_daily":
                if int(it["item"]["iljin_index"]) in (1, 13, 25, 37, 49):
                    keep.append(it)
            elif it["task"] == "lens_translation":
                if it["item"].get("scene") in ("카톡", "연애", "갈등"):
                    keep.append(it)
            else:
                keep.append(it)
        items = keep
    return items


PROMPT_FILES = {
    "self_pattern": "self_pattern.txt",
    "pair_core": "pair_core.txt",
    # 케미 충돌(싸웠을 때)은 pair_core 프롬프트의 금지어 규칙을 그대로 쓰고 대사만 상황에 맞춘다
    "pair_conflict": "pair_core.txt",
    "pair_daily": "pair_daily.txt",
    "lens_translation": "lens_translation.txt",
}


def group_into_requests(items: list[dict], per_request: int = 25) -> list[dict]:
    """같은 task/situation끼리 묶어 JSONL 배치 요청으로 만든다."""
    buckets: dict[str, list[dict]] = {}
    for it in items:
        buckets.setdefault(f"{it['task']}", []).append(it)

    requests = []
    n = 0
    for task, group in buckets.items():
        for i in range(0, len(group), per_request):
            chunk = group[i:i + per_request]
            n += 1
            requests.append({
                "custom_id": f"{task}-{n:04d}",
                "method": "POST",
                "url": "/v1/chat/completions",
                "body": {
                    "model": os.environ.get("CHEMI_BATCH_MODEL", "gpt-4o-mini"),
                    "temperature": 0.85,
                    "messages": [
                        {"role": "system", "content": (PROMPT_DIR / PROMPT_FILES[task]).read_text(encoding='utf-8')},
                        {"role": "user", "content": json.dumps([c["item"] for c in chunk], ensure_ascii=False)},
                    ],
                },
                "_meta": [{"combo_key": c["combo_key"], "situation": c.get("situation", "none"),
                           "archetype": c.get("archetype"), "tone_key": c.get("tone_key")} for c in chunk],
            })
    return requests


def estimate(items: list[dict], model: str = "gpt-4o-mini") -> dict:
    pricing = PRICING.get(model, PRICING["gpt-4o-mini"])
    tok_in = tok_out = 0
    system_tokens = {task: 1100 for task in TOKENS_PER_ITEM}
    for it in items:
        i, o = TOKENS_PER_ITEM[it["task"]]
        tok_in += i + system_tokens[it["task"]] / 25
        tok_out += o
    usd = tok_in / 1_000_000 * pricing["in"] + tok_out / 1_000_000 * pricing["out"]
    return {"items": len(items), "tokens_in": int(tok_in), "tokens_out": int(tok_out),
            "usd": round(usd, 4), "krw": int(usd * 1400), "model": model}


# ---------------------------------------------------------------------------
# 검수 / 적재 변환
# ---------------------------------------------------------------------------
def validate_row(row: dict, task: str) -> list[str]:
    problems = []
    text = json.dumps(row, ensure_ascii=False)
    for bad in FORBIDDEN:
        if bad in text:
            problems.append(f"금지어:{bad}")
    if task == "self_pattern":
        if len(row.get("lines", [])) != 3:
            problems.append("lines!=3")
    if task in ("pair_core", "pair_conflict"):
        if len(row.get("bans", [])) != 2:
            problems.append("bans!=2")
        if len(row.get("cheats", [])) != 2:
            problems.append("cheats!=2")
    for k in ("point", "my_lens", "their_lens", "translated"):
        if k in row and len(row[k]) < 20:
            problems.append(f"{k}:too_short")
    return problems


def ingest(output_jsonl: Path, out_jsonl: Path) -> None:
    rows, bad = [], []
    with output_jsonl.open(encoding="utf-8") as f:
        for line in f:
            try:
                rec = json.loads(line)
                content = rec["response"]["body"]["choices"][0]["message"]["content"]
            except Exception as exc:  # noqa: BLE001
                bad.append({"error": f"envelope:{exc}"})
                continue
            meta = rec.get("custom_id", "")
            task = meta.split("-")[0]
            start, end = content.find("["), content.rfind("]")
            if start < 0 or end < 0:
                bad.append({"error": "no_json_array", "custom_id": meta})
                continue
            try:
                arr = json.loads(content[start:end + 1])
            except json.JSONDecodeError as exc:
                bad.append({"error": f"json:{exc}", "custom_id": meta})
                continue
            for row in arr:
                problems = validate_row(row, task)
                if problems:
                    bad.append({"custom_id": meta, "problems": problems, "row": row})
                    continue
                if task == "self_pattern":
                    combo = f"{row['day_stem']}_{row['mbti']}"
                    payload = {"name": row.get("name"), "lines": row.get("lines"), "chips": row.get("chips")}
                    headline = row.get("headline")
                elif task == "lens_translation":
                    combo = f"{row['archetype']}__{row['tone_key']}"
                    payload = {k: row.get(k) for k in ("my_lens", "their_lens", "translated", "experiment", "tone_note", "chips")}
                    headline = row.get("translated")
                else:
                    combo = f"{row['archetype']}__{row['tone_key']}__{row['situation']}"
                    payload = {k: row.get(k) for k in ("point", "bans", "cheats", "do_together", "fight_together", "fact_bomb")}
                    headline = row.get("fact_bomb")
                rows.append({
                    "module_type": task,
                    "combo_axis": f"archetype_x_tone" if task.startswith("pair") else task,
                    "combo_key": combo,
                    "archetype": row.get("archetype"),
                    "tone_key": row.get("tone_key"),
                    "situation": row.get("situation", "none"),
                    "score_hint": row.get("score_hint"),
                    "headline": headline,
                    "payload": json.dumps(payload, ensure_ascii=False),
                    "locale": "ko",
                    "prompt_version": os.environ.get("CHEMI_PROMPT_VERSION", "p1"),
                    "model": os.environ.get("CHEMI_BATCH_MODEL", "gpt-4o-mini"),
                    "qa_status": "draft",
                })

    out_jsonl.parent.mkdir(parents=True, exist_ok=True)
    with out_jsonl.open("w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    csv_path = out_jsonl.with_suffix(".csv")
    with csv_path.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows else [])
        if rows:
            w.writeheader()
            w.writerows(rows)

    print(f"적재 가능 {len(rows)}건 → {out_jsonl}")
    print(f"CSV(\\copy용) → {csv_path}")
    if bad:
        bad_path = out_jsonl.with_suffix(".rejected.jsonl")
        with bad_path.open("w", encoding="utf-8") as f:
            for b in bad:
                f.write(json.dumps(b, ensure_ascii=False) + "\n")
        print(f"검수 탈락 {len(bad)}건 → {bad_path} (해당 묶음만 재생성)")


# ---------------------------------------------------------------------------
# OpenAI Batch API
# ---------------------------------------------------------------------------
def submit(jsonl_path: Path) -> str:
    from openai import OpenAI  # pip install openai

    client = OpenAI()
    with jsonl_path.open("rb") as f:
        up = client.files.create(file=f, purpose="batch")
    batch = client.batches.create(input_file_id=up.id, endpoint="/v1/chat/completions",
                                  completion_window="24h",
                                  metadata={"app": "chemitalk", "pool": "chemi_module_pool"})
    print(f"batch_id={batch.id} (상태: {batch.status})")
    return batch.id


def poll(batch_id: str) -> None:
    from openai import OpenAI

    client = OpenAI()
    batch = client.batches.retrieve(batch_id)
    print(f"{batch.id}: {batch.status} (완료 {batch.request_counts.completed}/{batch.request_counts.total}, 실패 {batch.request_counts.failed})")
    if batch.status == "completed" and batch.output_file_id:
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        path = OUT_DIR / f"{batch_id}.jsonl"
        content = client.files.content(batch.output_file_id)
        path.write_bytes(content.read())
        print(f"결과 저장 → {path}")
        print(f"다음: python generate_chemi_pool.py --ingest {path}")


# ---------------------------------------------------------------------------
def main() -> int:
    ap = argparse.ArgumentParser(description="chemi_module_pool 배치 생성")
    ap.add_argument("--plan", choices=["full", "mvp"], default="full")
    ap.add_argument("--dry-run", action="store_true", help="JSONL만 생성 (API 키 불필요)")
    ap.add_argument("--estimate", action="store_true", help="토큰/원가 추정")
    ap.add_argument("--submit", action="store_true", help="Batch API 제출")
    ap.add_argument("--poll", metavar="BATCH_ID")
    ap.add_argument("--ingest", metavar="OUTPUT_JSONL")
    ap.add_argument("--out", default=str(OUT_DIR / "chemi_pool.jsonl"))
    ap.add_argument("--model", default=os.environ.get("CHEMI_BATCH_MODEL", "gpt-4o-mini"))
    args = ap.parse_args()

    if args.poll:
        poll(args.poll)
        return 0

    if args.ingest:
        ingest(Path(args.ingest), Path(args.out))
        return 0

    items = build_items(args.plan)
    requests = group_into_requests(items)
    est = estimate(items, args.model)

    print(f"계획: {args.plan} · 항목 {est['items']}건 · 요청 {len(requests)}개 (요청당 25건)")
    by_task = {}
    for it in items:
        by_task[it["task"]] = by_task.get(it["task"], 0) + 1
    for k, v in by_task.items():
        print(f"  - {k}: {v}건")
    print(f"추정: 입력 {est['tokens_in']:,} / 출력 {est['tokens_out']:,} 토큰 → ${est['usd']} (약 {est['krw']:,}원, {est['model']} Batch)")

    if args.estimate:
        return 0

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    jsonl = OUT_DIR / f"batch_input_{args.plan}_{datetime.now(timezone.utc):%Y%m%d%H%M}.jsonl"
    meta_path = OUT_DIR / f"{jsonl.stem}.meta.jsonl"
    with jsonl.open("w", encoding="utf-8") as f, meta_path.open("w", encoding="utf-8") as mf:
        for r in requests:
            meta = r.pop("_meta")
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
            mf.write(json.dumps({"custom_id": r["custom_id"], "items": meta}, ensure_ascii=False) + "\n")
    print(f"JSONL → {jsonl}")
    print(f"매핑 → {meta_path}")

    if args.submit:
        submit(jsonl)
    elif args.dry_run:
        print("dry-run 완료 (제출하지 않음). 실제 제출: --submit")
    return 0


if __name__ == "__main__":
    sys.exit(main())
