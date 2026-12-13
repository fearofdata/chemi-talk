# 케미톡 — 사주 × MBTI 케미 토크 MVP

**라이브: https://fearofdata.github.io/chemi-talk/** (GitHub Pages · `main` 브랜치 루트)

**생일만 넣으면 사주 100% 기본 결과가 먼저 열리고, MBTI를 추가하면 내 겉과 속·실전 관계 매뉴얼까지 해금되는**
**girls night 수다 톤 관계 엔터테인먼트 웹앱**입니다.

- **1단계 (생일만)** = 사주 100%: 타고난 본성·핵심 기질·관계 결·오늘의 컨디션·4:5 기본 카드
- **2단계 (MBTI 추가)** = 겉과 속 교차 분석(갭/시너지) + 실전 행동·갈등 매뉴얼 + 상대 공략 & 치트키
- MBTI 궁합은 4축 일치 감산이 아니라 **인지기능 8기능 스택(주·부·3차·열등)** 상호작용으로 계산
- **강제 폴백 없음**: 상대 MBTI를 모르면 `ENFP`로 가정하지 않고 **사주 100% 기본 케미**로 보여준 뒤 잠금 카드로 남김
- 가중치: 나 리포트 **사주 100**(MBTI 없음) / **80 : 20**(출생시간) / **70 : 30**(생일만)
- 1:1 케미 **사주 100**(한쪽이라도 MBTI 없음) / **75 : 25**(양쪽 시간) / **65 : 35**(한쪽이라도 생일만)
- 운영 중 LLM 호출 **0원**: 만세력 계산은 오픈소스, 문구는 사전 생성 풀 조회

---

## 1. 바로 실행 (빌드 없이)

```bash
# 방법 A — 파일 더블클릭
open index.html          # 또는 브라우저로 index.html 열기 (file:// 동작)

# 방법 B — 로컬 서버 (배포와 동일한 조건)
python3 -m http.server 4321
# → http://localhost:4321
```

빌드 산출물(`assets/app.js`)이 저장소에 들어 있어서 **npm 없이도 그대로 동작**합니다.

## 2. 개발 · 빌드

```bash
npm install
npm run build     # src/ → assets/app.js (esbuild IIFE 번들, 만세력 라이브러리 포함)
npm run dev       # watch 빌드
npm run validate  # 만세력 교차 검증 (docs/검증-만세력-교차검증.md 생성)
```

- Node 18+ / npm 9+
- 번들 크기: 약 330KB (만세력 엔진 포함, gzip 전)

## 3. 프로젝트 구조

```
mvp/
├── index.html                 # 단일 페이지 (앱 셸)
├── assets/
│   ├── styles.css             # 모던 화이트 카드 UI + 잠금 카드·16유형 그리드
│   └── app.js                 # 빌드 산출물
├── src/
│   ├── main.js                # 상태·라우팅·이벤트·시트(MBTI 해금 시트 포함)
│   ├── core/
│   │   ├── saju.js            # 만세력 어댑터 + 오행·합충·십성 테이블 + 오늘 일진
│   │   ├── mbti.js            # MBTI 축·톤 키 (기본값 가정 없음)
│   │   ├── functions.js       # ★ 8기능 스택 상호작용 엔진 (same/mirror/opposite/compete/cross)
│   │   ├── scoring.js         # 단계별 가중치, 사주 100 기본 케미, 매뉴얼 조립, 그룹 분석
│   │   └── selfReport.js      # 2단계 나 리포트(잠금/해금) 조립
│   ├── content/
│   │   ├── cognitive.js       # ★ 16유형 스택·작동 방식·여는 말/닫히는 말·유형별 대화 톤·오행 교차
│   │   ├── archetype.js       # 케미 결 9종 × 상황 3종 대사 풀
│   │   ├── tone.js            # MBTI 톤 6종 대사 + 미입력 톤
│   │   ├── daily.js           # 일진 연동 주제·장소·톤
│   │   ├── self.js            # 나 리포트 문구 풀(일간 10종 × MBTI 축)
│   │   └── group.js           # 그룹 분위기 담당·초대 훅
│   └── ui/                    # dom 유틸 · 화면 템플릿(잠금 카드·해금 시트) · 4:5 공유 카드 Canvas
├── backend/
│   ├── supabase_schema.sql    # PostgreSQL 15 DDL + 인덱스 + RLS + 폴백 함수
│   └── batch/                 # OpenAI Batch API 문구 풀 생성 + 시스템 프롬프트
└── docs/                      # 검증 결과·스크린샷
```

## 4. 기능 체크리스트

### 무가입 3단계 (생일 → 사주 기본 → MBTI 해금 → 케미)
- **1단계**: 첫 화면에서 로그인 없이 **내 정보만** 입력 — 별명·생일·성별·출생시간(선택)·MBTI(선택)
- **2단계**: **사주 100% 기본 리포트**가 첫 결과 — 캐릭터 별명 + 팩트폭행 / 타고난 기질 / 사주 관계 결 3카드 / 오늘 컨디션 / **4:5 기본 카드 저장** / **MBTI 해금 배너**
- **3단계**: 잠금 카드 CTA → **1클릭 16유형 선택** → 겉과 속 교차 분석 · 실전 관계 매뉴얼 · 상대 공략 해금
- **4단계**: "이제 누구랑 케미 볼래?" CTA → 상대 추가(직접 입력) 또는 초대 링크 → 케미 토크
- 연예인 프리셋 없음 · `localStorage`에 내 프로필과 **내 사람들** 목록 자동 저장

### 잠금/해금
- `겉과 속 교차 분석` · `나를 다루는 치트키` · `실전 행동·갈등·관계 매뉴얼`은 **잠금 카드**(예고 + CTA)
- 상대도 동일: 상대 생일만 → `사주 100` 기본 케미 + `실전 관계 매뉴얼` 잠금 → 상대 MBTI 추가 시 해금
- MBTI를 비우면 언제든 잠금 상태로 돌아가고, 사주 기본 결과·카드·케미는 그대로 동작

### 탭 1 · 내 사람들
- 저장된 사람 목록 + 이름 검색 + **오늘의 매치**(텐션 최고 / 말조심)
- **타인 vs 타인 케미**: 아무 2명 선택 → 그 두 사람의 1:1 케미
- **그룹 토크**: 3명 이상 선택 → 분위기 담당 / 충돌 페어 / 전체 쌍별 랭킹 + **\"여기에 한 명 더 부르기\"** 빈자리 초대 훅

### 탭 2 · 케미 토크
- 상단 요약: 케미 별명 + 한 줄 팩트폭행 + 점수 링 + 가중치 배지(`사주 100` / `사주 75 : MBTI 25`) + MBTI 미입력 안내
- **4:5 케미 영수증 / 금지어 경고장** — Canvas로 1080×1350 PNG 실제 생성·저장
- **상황별 3단 토글** `평소 / 싸웠을 때 / 친해지고 싶을 때` — 대사·금지어·치트키가 전부 바뀜
- 수다 본문: 시간 순삭 포인트 / 분위기 싸해지는 말(유형별 금지어 포함) / 마음 여는 치트키(유형별 열리는 말 포함) / 같이 하면 재밌는 것·싸우는 것 / 오늘의 대화 주제·갈 곳
- **실전 관계 매뉴얼**(해금): 8기능 맞물림 헤드라인 + 받침/부딪힘 + 상대 작동 4행(결정·갈등·감정·속도) + 열림/닫힘
- **속마음 번역기**: 내 렌즈 / 상대 렌즈 / 번역된 말하기 / 행동 실험
- 근거 칩은 맨 아래 `#일간_정화 × #INTJ × #Ne_주기능` 형태로만 (본문에 사주 용어·기능 코드 없음)

### 탭 3 · 나
- 위 2단계 리포트와 동일 — 사주 기본/해금 상태 그대로
- **나만의 4:5 공유 카드**(1080×1350 PNG) — 기본 카드에는 MBTI 해금 예고 박스 포함
- **케미 초대장 링크 복사** → 상대가 열면 생일만으로 기본 결과, MBTI 넣으면 매뉴얼까지 (`?invite=`)

## 5. 배포

### Vercel (권장)
```bash
npx vercel --prod        # 정적 배포, vercel.json이 /invite 경로를 index.html로 rewrite
```
프로젝트 설정: Framework **Other**, Build Command 없음, Output Directory `.`

### GitHub Pages
`index.html`, `assets/`를 그대로 올리면 됩니다. 초대 링크는 `index.html?invite=...` 형태로 동작합니다.

### Supabase (백엔드 · Phase 2)
1. 새 프로젝트 생성 → SQL Editor에서 `backend/supabase_schema.sql` 실행
2. `chemi_module_pool`에 배치 결과 적재 (아래 6번)
3. `daily_ganji_calendar` 시드는 `mtgmtg1/saju-calendar-data` CSV(1900~2100, 73,414행)를 `\copy`로 적재 후, `manseryeok`으로 임의 200일 재계산 대조
4. RLS는 개인 데이터(내 프로필·그룹·초대장)만 본인 허용, 문구 풀·일진은 읽기 공개로 설정되어 있음

## 6. 문구 풀 배치 생성 (운영 LLM 0원)

```bash
cd backend/batch
python3 generate_chemi_pool.py --plan full --estimate   # 토큰·원가만 확인
python3 generate_chemi_pool.py --plan full --dry-run    # JSONL 생성 (API 키 불필요)

export OPENAI_API_KEY=...
python3 generate_chemi_pool.py --plan full --submit     # Batch API 제출
python3 generate_chemi_pool.py --poll batch_xxx         # 상태 확인 + 결과 다운로드
python3 generate_chemi_pool.py --ingest out/batch_xxx.jsonl --out out/chemi_pool.jsonl
```

| 계획 | 항목 수 | 요청 수 | 추정 원가 (gpt-4o-mini Batch) |
|---|---|---|---|
| `full` | 3,440건 | 140개 | 약 435원 |
| `mvp` | 454건 | 20개 | 약 52원 |

- `full` 구성: self_pattern 160 · pair_core 960 · pair_conflict 480 · pair_daily 1,440 · lens_translation 400 (MBTI 없는 base 문구는 별도 확장)
- 결과는 전부 `qa_status='draft'`로 들어가고, 검수(금지어·글자 수·필드 개수 자동 검사 + 사람 검수) 후 `live`로 전환

## 7. 검증

> 검증 스크립트(`scripts/`)와 스크린샷·결과(`docs/`)는 개인 테스트 데이터가 담겨 있어 이 저장소에는 포함하지 않고 로컬 워크스페이스에만 보관합니다.

- 만세력 계산 교차 검증: `docs/검증-만세력-교차검증.md` (일주 21/21 · 일진 연속성 200/200)
- 화면 동작 검증: `docs/검증-화면-동작.md` (headless Chromium **74/74** + `file://` **9/9**, 콘솔 에러 0건, 스크린샷 `docs/screenshots/`)
- `npm run build` 에러 0건

## 8. 라이선스 · 데이터 출처

- 만세력 계산: [yhj1024/manseryeok](https://github.com/yhj1024/manseryeok) (MIT) — KASI 정본 기반, 런타임 의존성 0
- 일진·절기 시드: [mtgmtg1/saju-calendar-data](https://github.com/mtgmtg1/saju-calendar-data) (CC BY 4.0, 출처 표기 시 상업 이용 가능)

## 9. 콘텐츠 원칙

- 본문에 사주 용어(간지·십성·충·합·용신)와 인지기능 코드 노출 금지 — 근거 칩에서만
- 운명·건강·재물·수명 단정 금지, 사람을 단정하는 문장 금지
- 모든 문장은 생활 대사 중심, 교과서식 \"~하는 성향입니다\" 금지
- 재미로 보는 콘텐츠이며, 입력 정보는 브라우저(localStorage)에만 저장 (서버 전송 없음)
