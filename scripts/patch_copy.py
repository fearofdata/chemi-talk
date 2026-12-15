"""문구 교정 패치 적용기 — old/new 쌍을 파일에 적용하고, old가 정확히 1회만 있는지 검증한다.
사용: python3 scripts/patch_copy.py patches.json   (JSON: [{"file": "...", "old": "...", "new": "..."}])
"""
import json
import pathlib
import sys

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
patches = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
by_file = {}
for p in patches:
    by_file.setdefault(p['file'], []).append(p)

ok = True
for rel, items in by_file.items():
    fp = ROOT / rel
    text = fp.read_text(encoding='utf-8')
    for p in items:
        n = text.count(p['old'])
        if n != 1:
            print(f'FAIL {rel}: {n}회 — {p["old"][:60]}')
            ok = False
            continue
        text = text.replace(p['old'], p['new'])
    fp.write_text(text, encoding='utf-8')
    print(f'ok {rel}: {len(items)}건')
if not ok:
    raise SystemExit(1)
