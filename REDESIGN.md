# Flow — School · UI/UX 전면 개편 (2026-11-30)

## 0. 작업 기준 커밋

| 항목 | 값 |
|---|---|
| 운영 URL | https://blank-app.agfvrd.workers.dev/ |
| 운영 응답 헤더 | `x-flow-ui-release: c8ca10ca983a` |
| 운영 코드 커밋 | `c8ca10ca983a93fee47a19bcdb70449a1900279f` |
| 해당 브랜치 | `flow-vector-controls-20261126` (이 커밋을 포함하는 유일한 원격 브랜치) |
| 브랜치 tip | `21db1bc` — 문서 1개(`docs/FLOW_ARRIVAL_TODAY_PASS5_2026-11-27.md`)만 추가, UI 코드 동일 |
| `main` | `b1ac095` (2026-10-20) — **운영과 무관**. 이 브랜치와 merge-base가 없음(별도 계보) |

`gh`/`git`으로 모든 브랜치를 확인해 `c8ca10ca`를 포함하는 브랜치가 `flow-vector-controls-20261126` 하나임을 확인했고,
그 커밋에서 로컬 브랜치 `redesign/ui-ux-20261130`을 만들어 이 디렉터리에 클론했습니다. (`main`은 건드리지 않음)

## 1. 접근 방식

이 앱은 Leptos/Rust → WASM(`flow-school-web-*.wasm`)으로 DOM을 그리며, 저장소에는 **Rust 소스가 없고 빌드 산출물만** 있습니다.
따라서 마크업/핸들러를 건드리지 않고 **마지막에 로드되는 새 CSS 레이어 + 최소 JS(정적 목록 1개)** 로 리스킨했습니다.

추가한 파일

- `flow-redesign-20261130.css` — 디자인 토큰 + 전 화면 스타일 (약 2,300줄)
- `flow-redesign-20261130.js` — 랜딩의 정적 기능 목록(01~04)만 추가. 데이터/요청/핸들러 없음. Leptos가 다시 그리면 스스로 복구
- `index.html` — 위 두 파일 `<link>/<script>` 추가 (캐시 버스팅 `?v=redesign-3`)

기존 기능·저장소 키(`flow-school-profile-v3`), 날짜 릴본/휠/급식/버스 스크립트의 DOM 계약은 그대로 두었습니다.

## 2. 디자인 원칙 (적용 규칙)

- **액센트는 하나만**: 테라코타(`#cf7a62`)는 "지금/다음"에만. 선택 상태는 잉크(`#191b18`), 구분은 톤과 여백.
- **실선 테두리 최소화**: 카드 경계는 2단 그림자(접지+환경)와 표면 톤 차이로. 1px 선은 목록 구분선에만.
- **타이포 계층**: 11 / 12.5 / 14 / 16 / 21 / 26px, 무게 400·500·550·650·700. 큰 숫자는 `tabular-nums`.
- **모바일 한 손 조작**: 터치 타깃 44px 이상, 하단 독은 화면 가장자리에서 띄운 프로스트 바(높이 66px, 안전영역 반영),
  콘텐츠 하단 여백 118px 확보.
- **모션**: 180~280ms `cubic-bezier(.22,1,.36,1)`, transform/opacity만. `prefers-reduced-motion`에서 전부 무효화.
- **다크 모드**: 동일 토큰 세트(`html[data-theme="dark"]`)로 파생. 선택 상태는 다크에서 액센트로 반전.
- 이모지 0건. 아이콘은 기존 손그림 SVG 세트만 사용.

## 3. 화면별 변경

### 3.1 랜딩 (학교 검색)

| 이전 | 이후 |
|---|---|
| 브랜드·부제·설명이 CSS로 숨겨져 빈 화면에 작은 카드 하나 | `flow.` 워드마크 + School 배지, 2행 헤드라인 + 손그림 밑줄, 부제 노출 |
| 460px 카드, 45px 입력 + 분리된 검색 버튼 | 카드 안에 56px 필드 + 내부 잉크 버튼(한 손 도달), 포커스 시 표면 전환 |
| 기능 안내 없음 | 01~04 기능 목록(시간표·급식·학사일정·버스) — 정적 텍스트 |
| 하단 50% 공백 | 하단 고정 메타(데이터 출처), 데스크톱은 2단(좌: 카피+목록 / 우: 검색 카드) |
| 학교 선택 후 학년/반 폼이 붙어 지저분 | 선택 요약을 틴트 행으로, 학년/반 2열, 잉크 CTA |

### 3.2 오늘

- 날짜 릴본: 월 타이틀 16.5px + 34px 원형 화살표, 요일 셀 50~54px, **선택=잉크**, 오늘=틴트.
- 시간표 카드: 21px 타이틀 + 개수 칩, `과목 수정`은 밑줄 텍스트, 하루/주간 토글은 **선택=잉크 알약+흰 글씨**,
  비선택=연한 톤(급식 `주간|월간`과 같은 형식, 달력 필터 칩·날짜 릴본의 선택 상태와 동일).
- 다음 교시: 점·제목·시각·남은 시간·주의문을 3행 그리드로 정리, 진행바 2px.
- 교시 행: 48~56px, 번호는 30×26 칩, 지난 교시 45% 감쇠, 다음 교시만 액센트.
- 급식 카드: 메뉴 2열(불릿 4px), 주간 이동 32px 원형 화살표, 주간 그리드 5칸을 40px 동일 높이로.
- 하단 독: 22px 라운드 프로스트 바 + 액센트 틴트 썸(선택 표시), 라벨 10.5px.

### 3.3 일정

- 20px 씬 타이틀 + 23px 월 타이틀, 34px 원형 월 이동.
- 달력 셀: 날짜 12.5~14px, 일정 텍스트 액센트 9.5~10.5px, 오늘=틴트 원, 선택=잉크 원.
- 회전 휠: 이웃 달 카드를 양옆에 살짝 노출(각 약 29px)해 스와이프·탭으로 달을 넘기는 원래 조작을 유지하되,
  카드 톤은 새 표면(22px 라운드·`--fr-surface`·2단 그림자)으로 통일. 슬리버 안의 월 라벨만 톤 칩으로.
- 선택한 날짜 카드: 잉크 슬라브 → 표면 카드(26px 숫자 + 요일 액센트).
- 이번 달 일정: 필터 칩(선택=잉크), 44px 행, 날짜/요일/이름/화살표 정렬. 데스크톱은 우측 레일로 이동.

### 3.4 학교 / 버스

- 학교 카드: 21px 이름, 주소, `학교·학급 변경` 고스트 필, 3분할 정보 블록(표면 톤).
- 바로가기: 2×2 카드, 상단 작은 분류 라벨 + 제목 + 우측 원형 화살표.
- 버스: 18px 타이틀 + 출처 칩, 52px 검색 필드 + 내부 검색 버튼, 즐겨찾기/근처 정류장 영역의 회색 판 제거,
  빈 상태 안내를 톤 박스로.

### 3.5 설정 / 첫 사용 가이드

- 설정: 행 15px 라벨 + 11.5px 설명, 토글은 고스트 필(가이드 보기만 액센트 틴트), 카드 최대 760px.
- 가이드(4단계 투어): 다크 → 라이트 표면 카드로 통일, 진행바·스텝 라벨·CTA를 같은 토큰으로.

## 4. 검증 결과

- 로컬 프리뷰: `serve.py`(정적 + `/api/*` 운영 프록시) → `http://127.0.0.1:8899`
- 캡처: `tools/capture.py` — 390×844(dpr2, Android UA) / 1440×900, 랜딩·오늘·일정·학교·버스·설정
- 기능 스모크: `tools/smoke.py` — **24/24 통과**
  (자동완성, 학교 선택/학년·반 저장, 시간표 4행, 다음 교시, 급식 6메뉴, 급식 주간→월간, 시간표 하루↔주간,
  날짜 선택, 달력 35셀, 필터 3종, 이번 달 일정, 바로가기 4링크, 버스 실시간 BIS 9행, 테마 전환)
- `console.error`/`pageerror` **0건**, 가로 넘침 **0건** (390/390, 1440/1440)
  — 일정 화면에서 넘쳤다고 보고되는 노드는 회전 휠의 이웃 달 카드뿐이고, 이는 휠 컨테이너의
  `overflow: hidden`이 잘라내는 의도된 카드입니다(운영 원본과 동일, 문서 스크롤 폭은 390/390).
  휠 카드를 제외한 넘침은 0건임을 `tools/qa-wheel-toggle.py`에서 따로 검사합니다.
- 인터랙션 QA: `tools/qa-wheel-toggle.py` — **25/25 통과**
  (두 토글의 선택 알약 색·글씨 대비·이동, 흰 썸 제거, 다크 반전, 휠 이웃 카드 2장·슬리버 29px·카드 톤,
  본 달 카드 축소, 스와이프로 11→10월, 이웃 카드 탭으로 10→11월)
- 다크 모드 확인: `shots/wip/dark-m-today.png`
- 타이포 검증용 로컬 폰트: Roboto(라틴) + Noto Sans CJK KR(한글) — Android Chrome과 같은 폴백이 되도록 설정
  (`/workspace/.config/fontconfig/fonts.conf`, 캡처 시 `FONTCONFIG_FILE`)

## 5. 산출물

```
documents/blank-app-redesign/
├── flow-redesign-20261130.css      ← 새 디자인 레이어
├── flow-redesign-20261130.js       ← 랜딩 기능 목록(정적)
├── index.html                      ← 두 파일 링크 추가(유일한 기존 파일 수정)
├── serve.py                        ← 로컬 프리뷰 서버 (/api → 운영 프록시)
├── tools/capture.py                ← 화면 캡처 + 넘침/오류 리포트
├── tools/smoke.py                  ← 기능 회귀 스모크
├── tools/qa-wheel-toggle.py        ← 토글 알약·회전 휠 QA (색/기하/스와이프)
├── tools/qa-toggle-parity.py       ← 두 토글 computed style 일치 검사 (기하·타이포)
├── tools/compare.py                ← 전/후 비교 시트 (뷰포트 + 전체 길이)
└── shots/
    ├── before/  before-{m,d}-{landing,today,calendar,school,bus,settings}[-full].png
    ├── after/   after-...  (동일 세트)
    ├── compare/ compare-...  + compare-m-{today,calendar,school,bus}-full.png
    └── qa/      toggles-light.png · toggles-dark.png · wheel-rest.png · wheel-dark.png
                 toggle-parity-mobile.png · toggle-parity-mobile-dark.png · toggle-parity-desktop.png
```

## 6. 배포 방법 (실행하지 않음 — 사용자 확인 후)

1. 이 브랜치(`redesign/ui-ux-20261130`)를 `flow-vector-controls-20261126`으로 push
2. Cloudflare Worker `blank-app`의 `V2_RELEASE` 값을 새 커밋 SHA로 재핀 (기존 방식: Worker가 GitHub 커밋을 핀)
3. 배포 후 `curl -sI https://blank-app.agfvrd.workers.dev/`로 `x-flow-ui-release` 확인

`main` 브랜치는 운영과 무관하므로 건드리지 않습니다.

## 7. 남은 한계

- Rust/WASM 본체를 다시 빌드하지 않았으므로, DOM 구조·마크업 변경(예: 섹션 재배치)은 CSS 그리드/order로만 처리했습니다.
- 실기기(삼성 터치·제스처), 스크린리더 음성, 실제 여러 학교 데이터로는 확인하지 않았습니다.
- 날짜 휠 스와이프·급식 주/월 스와이프의 관성 감도는 기존 스크립트 그대로입니다(시각 레이어만 변경).
- 랜딩의 01~04 목록은 마케팅용 정적 문구가 아니라 앱이 실제로 보여주는 기능 이름입니다.

## 8. 2차 수정 (2026-11-30, 사용자 지적 2건)

| # | 지적 | 처리 |
|---|---|---|
| 1 | `하루\|주간`, `주간\|월간` 토글이 흰 썸으로 바뀌며 다른 선택 상태와 형식이 달라지고 대비가 약함 | 선택=잉크(`#191b18`) 알약 + 종이색 글씨, 비선택=연한 톤으로 두 토글을 같은 규칙으로 통일. 시간표 토글은 기존 앱의 슬라이드 썸(`::before`)을 유지하되 색만 잉크로 바꿔 드래그 미리보기가 살아 있게 했고, 급식 토글은 버튼 자체 배경으로 같은 모양을 냅니다. |
| 2 | 일정 달력 양옆 회전 휠의 이웃 달 슬리버를 숨겨 슬라이드 감각이 사라짐 | `display:none`을 해제하고, 휠 모드(≤590px)에서 본 달 카드를 `calc(100% - 72px)`로 좁혀 10월·12월 카드가 양옆에 약 29px씩 보이게 복원. 이웃 카드는 `--fr-surface`·22px·2단 그림자로 새 카드 톤에 맞추고 월 라벨만 톤 칩으로 남겼습니다. 이웃 카드 높이는 본 달과 같게 맞춰 아래 날짜 카드를 침범하지 않도록 하고, 날짜 카드 z-index를 올려 회전하는 모서리가 뒤로 미끄러지게 했습니다. |

검증: `tools/smoke.py` 24/24, `tools/qa-wheel-toggle.py` 25/25, `console.error`/`pageerror` 0건,
스와이프 11→10월·이웃 탭 10→11월 동작 확인, 다크 테마 알약(밝은 잉크+어두운 글씨) 확인.

## 9. 3차 수정 (2026-11-30, 사용자 지적 2건 + 추가 확인)

| # | 지적 | 처리 |
|---|---|---|
| 1 | `하루\|주간`은 둥근 사각형, `주간\|월간`은 알약이라 형태·크기가 다름 | 두 토글을 **하나의 세그먼트 규칙**(같은 선언 블록에 `.switch-track`과 `.flow-meal-segment`를 함께 나열)으로 통일. 트랙 32px 높이·3px 인셋·`border-radius:999px`·`--fr-sunken` 배경, 버튼 **46×26px**·`padding:0 11px`·`font-size:11.5px`·`weight 600/650`·`border-radius:999px`로 양쪽 동일. 둘 다 **완전 둥근 알약**이고 썸·선택 버튼 모두 정확히 46×26, 999px로 같은 크기입니다. |
| 1-1 | (원인) 썸이 둥근 사각형으로 보인 이유 | 이전 레이어 `flow-editorial-refine-v2.css`의 `.switch-track:has(button.chosen)::before{border-radius:8px!important}`가 `:has()` 특이도(0,5,1)로 이 레이어의 `::before` 규칙(0,4,0)을 이기고 있었음. 같은 `:has()` 형태의 규칙을 뒤에 두어 999px로 되돌렸습니다. |
| 1-2 | (원인) 트랙·버튼 높이가 약 6px 달랐던 이유 | 시간표 트랙은 `min-height:35px`+1px 테두리(편집 레이어), 급식은 `padding:4px`·버튼 `min-height:30px`(기본 레이어)에서 와서 35px vs 29.8px였음. 공용 규칙에서 `height/min-height/max-height:32px`, `border:0`을 강제해 32px로 맞췄습니다. |
| 2 | 전체 길이 캡처가 뷰포트에서 잘려 급식 하단이 안 보임 | `tools/capture.py`의 `full_page=True` 샷에서 하단 고정 독(`position:fixed`)을 캡처 순간에만 문서 맨 아래로 옮겨 그립니다(`PIN_BOTTOM_BARS`). 이전에는 독이 뷰포트 위치(844px)에 한 번 그려져 급식 주간 그리드 위를 덮었습니다. 이제 문서 전체가 보이고, 독은 실제 스크롤 끝 위치에 그대로 남습니다. |

검증 (로컬 `http://127.0.0.1:8899` 프리뷰, 390×844·dpr2 / 1440×900):

- `tools/qa-toggle-parity.py` — **51/51 통과**. 측정값(라이트·다크·데스크톱 동일):
  트랙 32px · padding 3px · radius 999px · 배경 `rgb(233,231,223)`(다크 `rgb(29,32,28)`),
  버튼 46×26px · padding `0px 11px` · font 11.5px · radius 999px,
  선택 알약(시간표 썸) 46×26px/999px 잉크 = 급식 선택 버튼 배경과 같은 색, 글씨색·무게(650)도 동일.
- `tools/smoke.py` — **24/24 통과** (하루↔주간, 주간→월간, 날짜 선택, 달력 35셀, 필터 3종, 바로가기 4링크, BIS 도착 10행, 테마 전환, 가로 넘침·콘솔 오류 0).
- `tools/qa-wheel-toggle.py` — **25/25 통과** (알약 이동 `matrix(1,0,0,1,46,0)`, 휠 이웃 카드 29px, 스와이프 11→10월, 이웃 탭 10→11월, 다크 반전).
- 전체 길이 캡처: `after-m-today-full` 390×1087 · `-calendar-full` 390×1170 · `-school-full` 390×844 · `-bus-full` 390×844.
  비교 시트 `shots/compare/compare-m-{today,calendar,school,bus}-full.png` 생성. 프로덕션(before)도 같은 방식으로 다시 찍어 나란히 비교했습니다.
- 배포·푸시는 하지 않았습니다(로컬 수정만).

남은 관찰(이번에 고치지 않음): 모바일 하단 여백이 이중으로 잡혀 있습니다 — 기본 레이어 `.flow-main>.scene{padding-bottom:100px}` + 이 레이어의 `.flow-main{padding-bottom:118px}` = 218px.
그래서 오늘 화면은 콘텐츠가 870px에서 끝나는데 문서 높이는 1087px이고, 마지막 약 200px가 빈 공간입니다.
독 높이(약 82px)를 감안하면 100px 정도가 과한 여백인데, 레이아웃 변경은 이번 지적 범위 밖이라 손대지 않았습니다.
→ 10절에서 해결했습니다(하단 예약 110px 단일화, 오늘 문서 높이 1087 → 980px).

## 10. 4차 수정 (2026-11-30, 날짜 선택 스트립 · 하단 여백)

사용자가 세 안 중 **3번(SwiftPieces 스타일: 배경 없는 미니멀 숫자 + 선택일 캡슐 알약)** 을 골라 적용했습니다.
레퍼런스: `attachments/2026-11-30/ref3_swiftpieces_minimal_strip.png` (855×260, 선택 캡슐 58×84px, 비율 0.69, 요일 라벨은 숫자보다 밝은 회색, 오늘은 숫자 아래 점).

### 10.1 날짜 스트립

| 항목 | 이전 | 이후 |
|---|---|---|
| 비선택 셀 | 54px 둥근 사각 셀(호버 시 4% 틴트), 요일·숫자 모두 `--fr-muted` | 배경·테두리 없이 숫자만 떠 있는 형태. 요일 `--fr-muted` 10.5px / 숫자 `--fr-ink-2` 16.5px로 위계 분리 |
| 선택 셀 | 셀 전체를 잉크로 채운 둥근 사각형(radius 14px) | 세로 캡슐 알약 `border-radius:999px`, **38×50px(모바일) · 44×58px(데스크톱)**, 배경 `--fr-ink`, 글씨 `--fr-paper` |
| 구현 | 배경을 버튼에 직접 | 버튼은 투명하게 두고 `::before`가 캡슐을 그립니다. 터치 타깃은 그리드 셀 전체(약 47×50px) 그대로, 캡슐만 좁게 |
| 오늘(비선택) | `--fr-accent-tint` 배경 + 액센트 글씨 | 배경 없음, 숫자만 `--fr-ink` 650. 숫자 아래 5px 액센트 점(`::after`, 모바일 bottom 4px / 데스크톱 6px). 선택되면 점은 숨김 |
| 호버 | 셀 전체 틴트 | `(hover:hover)` 환경에서만 캡슐 자리에 6% 틴트 |
| 다크 | 셀 배경 `--fr-accent` + `#171917` 글씨 | 캡슐 `::before`를 `--fr-accent`로, 글씨 `#171917`, 요일은 66% 혼합 |

상태 클래스는 실제 앱이 쓰는 `.is-selected` / `.is-today` 그대로입니다(DOM: `button.flow-date-day > small.flow-date-weekday + strong.flow-date-number`).

### 10.2 모바일 하단 여백

- 원인: 기본 레이어 `.flow-main>.scene{padding-bottom:100px}` + 3차까지의 `.flow-main{padding-bottom:118px}` = 218px.
- 처리: 이 레이어에서 `.flow-main > .scene{padding-bottom:0}`으로 장면 쪽 예약을 없애고, `.flow-main`에만 110px(+safe-area)을 남겼습니다.
  110px은 **실제로 렌더되는 독 기준**입니다 — `flow-reading-order-v2`의 `.mobile-bottom.flow-icons-ready{height:70px; bottom:24px}`가 이 레이어의 66px/14px를 이기고 있어 독 상단이 화면 바닥에서 94px이고, 그 위 16px가 호흡입니다(가로 모드는 66px).
- 결과(390×844): 오늘 문서 높이 **1087 → 980px**, 마지막 카드 아래 빈 꼬리 약 200px 제거. 일정 화면도 프로덕션 3212px → 2324px(같은 콘텐츠, 빈 꼬리만 정리).

### 10.3 캐시 버스팅

`index.html`의 두 링크를 `?v=redesign-4`로 갱신(이전 `redesign-3`).

### 10.4 검증 (로컬 `http://127.0.0.1:8787`)

- `tools/smoke.py` — **24/24 통과** (날짜 선택 반응 포함), `console.error`/`pageerror` 0건, 가로 넘침 0건(390/390, 1440/1440).
- `tools/qa-toggle-parity.py` — **51/51 통과**, `tools/qa-wheel-toggle.py` — **25/25 통과** (회귀 없음).
- 날짜 스트립 실측: 캡슐 `::before` 38×50px(모바일)·44×58px(데스크톱), `border-radius:999px`, 선택 시 `rgb(25,27,24)` / 다크 `rgb(227,160,141)`; 오늘 점 5px `rgb(207,122,98)`; 360px에서도 넘침 없음(360/360).
- 주 이동(다음/이전 주) 후 선택일이 화면 밖이면 강조가 없는 것은 기존 동작 그대로입니다(선택 상태는 현재 주에만 존재).
- 캡처: `shots/after/after-m-today-full.png`(390×980), `after-m-today-dark.png`, `after-d-today.png`,
  비교 시트 `shots/compare/compare-m-today-full.png` 갱신. `tools/shot-today.py`를 추가해 오늘 화면 라이트/다크만 빠르게 다시 찍을 수 있게 했습니다.
- 배포·커밋·푸시는 하지 않았습니다(로컬 수정만).

## 11. 운영 배포 (2026-11-30 11:27 KST)

| 항목 | 값 |
|---|---|
| 운영 URL | https://blank-app.agfvrd.workers.dev/ |
| 배포 코드 커밋 | `0365e25cba29b53983fa5203d18305bcd850969b` |
| 푸시 | `flow-vector-controls-20261126` (`21db1bc..0365e25`, fast-forward) · `main` 미접촉 |
| Worker `blank-app` 버전 | `48217e03` (Active, 100%, Dashboard, 2026-11-30 02:27:24 UTC) |
| 직전 버전(롤백 지점) | `8166c92f` (2026-11-26 15:13:21 UTC) |
| 응답 헤더 | `x-flow-ui-release: 0365e25cba29` |

1. `redesign/ui-ux-20261130`를 `21db1bc` 위로 리베이스해 커밋 `0365e25`를 만들고 운영 브랜치로 fast-forward 푸시했습니다.
   커밋에는 `index.html`, `flow-redesign-20261130.css`, `flow-redesign-20261130.js`, 이 문서만 들어갑니다(스크린샷·로컬 도구는 제외).
2. Worker는 별도 API 토큰 없이 대시보드 코드 편집기에서 `const V2_RELEASE` 값만 `c8ca10ca…` → `0365e25c…`로 바꿔 Deploy 했습니다.
   `LEGACY_RELEASE`(`b1ac095…`)·바인딩·나머지 코드는 그대로이고, 이번 릴리스는 **문서 외 사이트 자산이 이전 릴리스와 동일 경로**입니다.
3. 롤백: Worker 버전 `8166c92f`로 되돌리거나 `V2_RELEASE`를 `c8ca10ca983a93fee47a19bcdb70449a1900279f`로 복원합니다.

### 라이브 검증 (https://blank-app.agfvrd.workers.dev)

- `GET /`: 200, `x-flow-ui-release: 0365e25cba29`, `cache-control: no-store`, HTML에 `flow-redesign-20261130.css/js?v=redesign-4` 두 줄 포함.
  index.html sha256 `df7dd4e3eea4db2145d8e94a650c4dfae750b1d0e6581b1da9b75024d48d0fad` = 로컬.
- `flow-redesign-20261130.css` 200 · `text/css` · sha256 `2ac573869d397530f760f9ad01d5c20be7f1aa706a99507e0f1b4477f6d03697` = 로컬,
  `flow-redesign-20261130.js` sha256 `a3fb6b1bb5e5299ea33deaf87d23ade1589c35a08076e0bb4c0b55923d00a5bf` = 로컬.
- `index.html`이 참조하는 39개 자산: **39/39 HTTP 200**.
- `tools/smoke.py --base https://…`: **24/24** (학교 검색·학년/반 저장, 오늘 4행·다음 교시, 급식 6메뉴·주간→월간 23칸, 하루↔주간,
  날짜 선택, 달력 35셀, 필터 3종, 이번 달 일정 16건, 바로가기 4, BIS 도착 10행, 테마 전환, 넘침 390/390, 콘솔 오류 0).
- `tools/qa-wheel-toggle.py --base …`: **25/25** (두 토글 잉크 알약 동일, 휠 이웃 카드 29px·본 달 282/354, 스와이프 11→10월·이웃 탭 10→11월, 다크 반전).
- `tools/qa-toggle-parity.py --base …`: **51/51** (라이트·다크·데스크톱 1440에서 트랙 32px·radius 999px·버튼 46×26·글씨 11.5px·선택 알약 동일).
- `tools/measure-strip.py --base …`: 선택 캡슐 `::before` **모바일 38×50 · 데스크톱 44×58px**, `border-radius:999px`, 잉크 `rgb(25,27,24)`(다크 `rgb(227,160,141)`),
  버튼 배경 투명·터치 셀 47×50(모바일)·70×58(데스크톱), 요일 10.5px · 숫자 16.5px/600.
  다른 날짜 선택 시 캡슐이 그 날로 이동하고 오늘 칸에는 5px 액센트 점이 나타나며, 이전/다음 주 이동(11-30주 → 12-07주 → 복귀)도 오류 없음.
- `tools/capture.py --base … --mobile/--desktop`: 12+12장 캡처, `console.error`/`pageerror` **0건**, 가로 넘침 **0건**(390/390, 1440/1440).
  일정 화면 `offenders`는 회전 휠의 이웃 달 카드뿐(휠 컨테이너 `overflow:hidden`이 잘라냄, 문서 폭 390/390).
- 라이브 캡처: `shots/live/live-m-{landing,guide,today,today-full,calendar,school,bus,settings}.png`,
  `live-d-*` 동일 세트, 날짜 스트립 `shots/live/strip-mobile-ribbon.png`·`strip-mobile.png`·`strip-desktop.png`·`strip-picked.png`,
  계측값 `shots/live/strip-measure.json`, 스모크 결과 `shots/smoke-result.json`.
- 임시 API 토큰은 발급하지 않았습니다(대시보드 편집·배포만 사용).


## 12. 5차 수정 (2026-11-30, 주간 스와이프 · 급식 월간 고정)

사용자 요청 2건: ① 오늘 탭 주간 날짜를 **슬라이드해서 넘기기**, 선택은 애플식 **정원(○)** ② 급식은
`주간|월간` 선택 없이 **항상 월간 캘린더**.

### 12.1 주간 스트립 — 스와이프 페이징

| 항목 | 이전 | 이후 |
|---|---|---|
| 구조 | `.flow-date-week-window > .flow-date-week-grid` (7/14칸) | `.flow-date-week-window > .flow-date-week-track(flex) > .flow-date-week-grid × N` |
| 드래그 | pointerup에서 38px 넘으면 한 주 교체 후 12px 페이드인 | 손가락을 따라 트랙이 실제로 이동. 이웃 주(양옆) 페이지가 같은 트랙에 미리 그려져 있어 새 주가 옆에서 **밀려 들어옴** |
| 놓을 때 | 즉시 교체 | 거리 22%(약 78px) 또는 속도 0.4px/ms 이상이면 플링, 그 밖에는 제자리 스냅(240ms) |
| 끝단 | 그냥 무시 | 고무줄(0.3배, 창 폭의 32% 한계) — 이전/다음 페이지가 없을 때만 |
| 화살표 | 12px 페이드 | 같은 페이지 슬라이드(190~430ms, `cubic-bezier(.16,.92,.24,1)`) |
| 한 페이지 | 7일(넓은 화면 14일) | 동일. 데스크톱은 14칸 = **2주**씩 이동 |
| 세로 제스처 | 무시 | `touch-action: pan-y pinch-zoom` 그대로 — 세로 드래그는 페이지 스크롤 |
| 탭 | 날짜 선택 | 날짜 선택 유지. pointer capture는 **가로 잠금 이후에만** 걸어 탭의 click이 셀에 도달 |
| 감속 모션 | — | `prefers-reduced-motion`에서 슬라이드·스냅 애니메이션 0ms |

구현은 `flow-date-ribbon-v2.js`(스트립 DOM 소유자)에서 했고, 마크업 계약(`button.flow-date-day > small + strong`,
`.is-selected`/`.is-today`, `aria-current`)은 그대로입니다.

### 12.2 날짜 선택 — 숫자만 정원

| 항목 | 이전(10절) | 이후 |
|---|---|---|
| 선택 표시 | 요일+숫자를 감싸는 세로 캡슐 `::before` 38×50 / 44×58px | **숫자 strong 자체가 정원**. 모바일 34×34px, 데스크톱 36×36px, `border-radius:50%`, 배경 잉크 · 글씨 종이색 |
| 요일 | 캡슐 안 | 정원 바깥 위, `--fr-muted` 10.5px (선택 시 `--fr-ink-2`) |
| 오늘(비선택) | 액센트 점 5px | **액센트 숫자**(`--fr-accent-deep`, 650) + 1.5px 액센트 헤어라인 링. 점은 제거 |
| 셀 | 54px(모바일)·58px(데스크톱) | 54px·58px 유지, 캡슐/배경/테두리 없음 |
| 다크 | 캡슐 `--fr-accent` + `#171917` 글씨 | 동일 규칙을 정원에 적용(선택=액센트 정원, 오늘=액센트 숫자·링) |

`::before`/`::after`는 `content:none`으로 비워, 상위 레이어(구 캡슐·점) 규칙이 남아 있어도 그려지지 않습니다.

### 12.3 급식 — 토글 제거, 월간 고정

- `flow-meal-select-fast-v1.js`: `mode` 초기값·리셋값을 `month`로, 카드 헤더에서 `.flow-meal-segment`(주간|월간)를
  DOM에서 제거(숨김이 아니라 삭제). 관련 `bindSegment`/`setMode` 핸들러도 삭제. 데이터·요청 로직은 그대로.
- `flow-meal-month-grid-v1.css`의 78px 셀·스크롤(312/270/256px) 대신 이 레이어에서 **한 달이 스크롤 없이** 들어오도록 재정의:
  5열 · 셀 46px · 테두리 없음 · 요일 머리 18px · 월 이동은 기존 `<` `>`(월간 기준)와 좌우 스와이프.
- 셀 표시: 숫자(13px/600) + 급식이 있는 날은 숫자 아래 4px 테라코타 점, 없는 날(`.is-no-meal`)은 연한 숫자만.
  선택일은 숫자만 28px 잉크 정원(다크=액센트), 오늘은 액센트 숫자 + 헤어라인 링.
- `makeDate()`가 `.is-today`를 붙이고, 월간 렌더는 **그 달 평일이 하나도 없는 주(맨 위·아래 빈 행)를 건너뜀**
  (예: 2026년 11월은 11/1이 일요일이라 첫 주가 통째로 빈 행이었음 → 5행).
- 월간 날짜 탭 → 위 메뉴(중식·칼로리·메뉴) 갱신 확인.

### 12.4 검증 (로컬 `http://127.0.0.1:8899`)

- `tools/qa-strip-swipe.py` (신규) — **27/27 통과**
  · 선택 정원 34×34(모바일)·36×36(데스크톱)·`50%`·잉크/종이, 셀 배경 투명·`::before` 없음, 요일은 정원 위
  · 오늘 비선택 = `rgb(157,76,55)` 숫자 + `inset` 링
  · 드래그 중 이웃 페이지 2장·트랙 `matrix(1,0,0,1,-485,0)`, 놓으면 다음 주(30→07), 복귀(07→30주), 짧은 드래그 스냅,
    빠른 플릭(70px/24ms)도 다음 주, 드래그가 지나간 날을 선택하지 않음, 세로 드래그는 주 유지(스크롤 179px),
    화살표 페이징, 날짜 탭 선택, 다크 선택 정원 `rgb(227,160,141)`
  · 급식: 토글 0개, `data-view=month`, 5열, 스크롤 0px, 21칸(11월)·23칸(12월), 날짜 탭 → 메뉴 갱신
- `tools/smoke.py` — **25/25** (급식 월간 고정·토글 없음·월간 날짜 선택 후 메뉴 갱신 항목으로 교체, 나머지 회귀 없음)
- `tools/qa-toggle-parity.py` — **37/37** (시간표 토글 규격 유지 + 급식 토글 제거·월간 고정을 라이트·다크·1440에서 확인)
- `tools/qa-wheel-toggle.py` — **22/22** (급식 토글 항목만 제거, 휠·알약·다크 회귀 없음)
- `tools/capture.py --mobile/--desktop`: 12+12장, `console.error`/`pageerror` **0건**, 가로 넘침 **0건**(390/390, 1440/1440).
  오늘 문서 높이 980 → **1166px**(월간 캘린더가 카드 안에 들어오면서 늘어난 만큼).

## 13. 운영 배포 (2026-11-30 12:56 KST)

| 항목 | 값 |
|---|---|
| 운영 URL | https://blank-app.agfvrd.workers.dev/ |
| 배포 코드 커밋 | `516970921411a212646336317638c8631fc94578` (최종) |
| 푸시 | `flow-vector-controls-20261126` (`0f04502..5169709`) · `main` 미접촉 |
| Worker `blank-app` 버전 | `fdf27144` (Active, Latest) |
| 직전 버전(롤백 지점) | `b92ea6e4` (첫 배포) · `48217e03` (개편 이전) |
| 응답 헤더 | `x-flow-ui-release: 516970921411` |
| 중간 배포 | `f8b3132` → Worker `b92ea6e4` (`x-flow-ui-release: f8b31329c052`), 이어서 빠른 연속 제스처 수정(`5169709`)을 재배포 |

대시보드 코드 편집기에서 `const V2_RELEASE`만 `0365e25c…` → `f8b31329c…`로 바꿔 Deploy 했고,
`LEGACY_RELEASE`·바인딩·나머지 코드는 그대로입니다. 임시 API 토큰은 발급하지 않았습니다.

### 라이브 검증

- `GET /`: 200 · `x-flow-ui-release: 516970921411` · `cache-control: no-store` · HTML에 `flow-redesign-20261130.css/js?v=redesign-5`.
- 바이트 일치(sha256, 라이브 = 로컬): `index.html` `0e0d1830…`, `flow-redesign-20261130.css` `599764d7…`,
  `flow-redesign-20261130.js` `a3fb6b1b…`, `flow-meal-select-fast-v1.js` `998a184c…`,
  `flow-date-ribbon-v2.js` `4fcfc29b…`(중간 배포) → 최종 릴리스는 `5169709`의 리본 스크립트(연속 제스처 처리 추가)로 교체.
- `index.html`이 참조하는 자산 39개: **39/39 HTTP 200**.
- `tools/smoke.py --base …`: **25/25** · `tools/qa-strip-swipe.py --base …`: **27/27** ·
  `tools/qa-toggle-parity.py --base …`: **37/37** · `tools/qa-wheel-toggle.py --base …`: **22/22**.
- `tools/measure-strip.py --base …`: 선택 정원 **모바일 34×34 · 데스크톱 36×36**, `50%`, 잉크 `rgb(25,27,24)`(다크 `rgb(227,160,141)`),
  셀 폭 47(모바일)/70(데스크톱), 트랙 `flex`, 이웃 페이지 0장(정지 상태).
- `tools/capture.py --base … --mobile/--desktop`: 12+12장, `console.error`/`pageerror` **0건**, 가로 넘침 **0건**(390/390, 1440/1440).
  라이브 캡처: `shots/live/live-m-m-today{,-full}.png`, `live-d-d-today.png`, 드래그 중 프레임 `shots/live/strip-mid-drag.png`,
  `strip-next-week.png`, `meal-month-live.png`, 다크 `strip-circle-dark-live.png`·`meal-month-dark-live.png`.
- 롤백: Worker 버전 `b92ea6e4`(리본 연속 제스처 이전) 또는 `48217e03`(개편 이전)으로 되돌리거나
  `V2_RELEASE`를 `f8b31329c052889b485eb08d9549205022b41800` / `0365e25cba29b53983fa5203d18305bcd850969b`로 복원.
- 배포 후 추가 수정 1건: 트랙이 움직이는 중에 들어온 두 번째 스와이프·화살표 연타를 버리지 않고,
  진행 중인 이동을 즉시 확정한 뒤 새 입력을 이어받도록 `flushSlide()`를 넣었습니다(빠른 두 번 스와이프 = 두 주).
