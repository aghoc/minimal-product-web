# 부품

실제 HTML은 `assets/starter/gallery.html`과 각 템플릿에 있다. 여기는 클래스, 구조, 치수, 주의점만 적는다. 아이콘은 템플릿 맨 위의 SVG 묶음(`<symbol id="i-…">`)을 `<svg class="p-icon"><use href="#i-chev-r"/></svg>`로 쓴다. 글자 화살표(›, →)는 쓰지 않는다.

## 목차
1. 범용 부품 표 · 2. 레이아웃 · 3. 상단바와 지역 내비 · 4. 히어로와 랜딩 띠 · 5. 버튼 · 6. 카드 · 7. 제품 랜딩 · 8. FAQ · 9. 도움말·문서 · 10. 긴 글·법률 · 11. 앱 부품 · 12. 떠 있는 층 · 13. 그림 자리 · 14. 푸터 · 15. JS 속성

## 1. 범용 부품 표

| 필요 | 클래스 | 비고 |
|---|---|---|
| 페이지 머리 | `.p-pagehead` (가운데) / `--left` | 189px 위 여백, 아이브로 → 제목 → 리드·검색 |
| 회색 카드 | `.p-card` (`__icon __title __desc __foot`) | 패딩 28, r24, hover 면 진해짐 |
| 다크 카드 | `.p-card.p-card--dark` | #1c1c1e |
| 테두리 카드 | `.p-panel` / `--raised` | 회색 바탕 위면 `--raised` |
| 카드 속 회색 칸 | `.p-inset` | |
| 링크 카드 | `.p-linkcard` (`__text __label __title`) | 1px 선, r18, 오른쪽 꺾쇠 |
| 검정 배너 | `.p-banner` (`__text __eyebrow __title __more`) | r28 |
| 글 카드 | `.p-postcard` (`__media __title __desc __meta`) | 그림 478:299 r20 |
| 다크 타일 | `.p-tile` (`__visual __foot __label __title __arrow`) | r32, 그림 254 |
| 원칙 | `.p-principle` (`__title __desc`) | 다크 2열 |
| 글+그림판 | `.p-split` / `--flip`, `.p-split__media` | 그림판 463×600 r32 |
| 검증 상자 | `.p-proof`, `.p-proof__icon` | 아이콘·값·행동 3열 |
| 요금제 | `.p-price` / `--featured` (`__name __desc __list __amount`) | |
| 후기 | `.p-quote` (`__text __by`) | |
| 쓰는 곳 | `.p-surface` (`__media __title`) | 그림 282:217 |
| 기능 행 | `.p-feature` / `--flip` (`__text __media`) | 5:7 비율 |
| 로고 띠 | `.p-logos`, `.p-logos__label` | 5열 → 3열 |
| 통계 | `.p-stat__label __value __delta` | `.p-panel--raised` 안 |
| 빈 상태 | `.p-empty` | |
| 표 | `.p-tablebox > .p-table` / `.p-table--plain` | 상자 없이 쓰면 `--plain` |
| 노트 | `.p-note` / `--warn` / `--danger`, `.p-note__label` | |
| 단계 | `.p-steps > .p-step > .p-step__n + .p-step__text` | |
| 단계 카드 | `.p-stepcard` (단계 + `.p-phone`) | 회색 r24 |
| 화면 묶음 | `figure.p-screens` (휴대폰 2~4개) | |
| 관련 글 | `.p-related` (`__label __list`) | 위 선 |
| 자료 타일 | `.p-asset` (`__media` / `--dark`, `__row __name __dl`) | 높이 200 |
| 명령 줄 | `.p-cmd` + 복사 버튼 | 검정 r12 고정폭 |

## 2. 레이아웃

- 폭: `.p-wrap`(993), `--grid`(980), `--doc`(1040), `--wide`(1200), `--prose`(720), `--read`(600). 모두 `min(폭, 100% - 여백*2)`이고 가운데 정렬.
- 섹션: `.p-section`(위아래 132), `--sm`(96), `--alt`(#0f0f0f, 다크 페이지에서 번갈아), `--grey`(#f5f5f7).
- 그리드: `.p-grid` + `--2/--3/--4`, 간격은 `--gap` 변수. 900px에서 3·4열 → 2열, 700px에서 1열. 모바일에서도 2열을 유지하려면 `--keep2`.
- 쌓기: `.p-stack`(세로 flex, `--gap`), 줄: `.p-row`(`--center`, `--between`).
- **흰 시트** `.p-sheet`: 하위 페이지 본문 판. 아래만 r60 + 큰 그림자. 상단바 높이만큼 위 패딩이 들어 있다. `<main class="p-main p-main--sheet">` 안에 두면 뒤의 고정 하늘 푸터가 시트 아래로 드러난다. 다크 페이지는 `.p-sheet.p-dark`.
- 숨기기: `.p-hide-sm`(≤700 숨김), `.p-show-sm`(>700 숨김), 스크린리더 전용 `.p-sr`.

## 3. 상단바와 지역 내비

```html
<header class="p-topbar" data-theme="clear" data-default="light" data-autohide>
  <div class="p-topbar__in">
    <a class="p-logo" href="/"><span class="p-logo__mark"></span>브랜드</a>
    <nav class="p-nav"><a class="p-nav__link" href="#">링크</a><a class="p-btn" href="#">주 행동</a>
      <button class="p-btn p-btn--ghost p-btn--icon p-menubtn" data-p-menu aria-controls="m" aria-expanded="false" aria-label="메뉴 열기">…</button></nav>
  </div>
</header>
<nav class="p-sheetmenu" id="m">…</nav>
```
- 77px 고정, 흰 유리(rgba(255,255,255,.78) + blur 14.6). `data-theme`: `clear`(히어로 위 투명), `light`, `dark`(rgba(0,0,0,.62), 글자 흰색, 버튼 흰색).
- 섹션에 `data-topbar="clear|light|dark"`를 달면 상단바 바로 아래 섹션에 맞춰 테마가 바뀐다. 없으면 `data-default`.
- `data-autohide`: 내려가면 숨고 올라가면 나타난다(.32s).
- 메뉴가 많으면 `.p-topbar--small`(13px 내비), 넓게 쓰려면 `--wide`.
- 700px 이하에서 내비 링크는 숨고 주 버튼(40px)과 `.p-menubtn`만 남는다. 모바일 메뉴는 `.p-sheetmenu`(24px 굵은 링크 목록).
- 지역 내비 `.p-localnav`(58, 상단바 바로 아래 sticky): `__title`(19/590) + 오른쪽에 `__links`(18px, 불투명도 .3 → 현재·hover 1) 또는 작은 검색. 다크 페이지는 `.p-dark` 안에 두면 검정 유리로 바뀐다.

## 4. 히어로와 랜딩 띠

- `.p-hero`(100svh, 최소 560) > `.p-hero__frame`(inset 0 23 32, 아래만 r81, 모래색 바탕) > 영상 `.p-hero__media` + `.p-hero__text`(top 34.9%, 폭 560) + `.p-hero__down`(둥실거리는 꺾쇠).
- 소개 띠: `.p-eyebrow` → `.p-h2`(margin-top 23) → 스토어 버튼 2개(간격 16) → 제품 그림 → `.p-pills`.
- 기능 알약 `[data-p-pills="3200"] > .p-pills__track > button.p-pill > .p-pill__fill + span`: 양옆 마스크 페이드, 현재 알약이 채워지며 가운데로 이동.
- 스크롤 배경 전환:
```html
<div class="p-zone" data-p-zone>
  <div class="p-zone__backdrop"><div class="p-zone__layer"><div class="p-zone__blur"></div><div class="p-zone__dim"></div></div></div>
  <section data-topbar="light">밝은 섹션</section>
  <section data-topbar="dark" data-p-fade>다크 섹션</section>
</div>
```
  `data-p-fade` 섹션이 화면에 들어오는 정도로 `--fade`(0→1)가 바뀌어 짙은 회색 + 흐린 영상이 깔린다. `.p-zone__blur` 자리에 실제 영상을 `filter:blur(25px)`로 넣는다.
- 스토리 `.p-story`(501 그림 + 405 글, 간격 55, 위 100 아래 180): `__media`(유기적 모양) `__text`(`.p-eyebrow--muted` → `.p-h3` → `.p-more`) `__credit`(14px .3).
- 신뢰 `.p-trust.p-dark`: 위로 159px 그라데이션이 겹쳐 앞 섹션과 이어지고 아래는 r81로 끝난다. 아이콘 → `.p-h2` → `.p-lead` → `.p-btn--line` 3개(첫째만 `.is-filled`) → `.p-tile` 3열(폭 980) → FAQ.

## 5. 버튼

| 클래스 | 모양 |
|---|---|
| `.p-btn` | 검정 알약 48, hover #2c2c2e, active #3a3a3c. `.p-dark` 안에서는 흰색 |
| `--xl` / `--md` / `--sm` | 52 / 40 / 32 |
| `--icon` | 정사각 원 |
| `--secondary` | #f5f5f7 |
| `--outline` | 흰 바탕 + #e8e8ed 선 (다크면 투명 + 흰 20% 선) |
| `--ghost` | 바탕 없음, hover 면 |
| `--danger` | #e40014 |
| `--store` | 53, r16, #f7f7f7, 18/590, 최소 165 |
| `--line` (+`.is-filled`) | 다크 위 흰 선 알약, 패딩 12 17 |
| `--glass` | 사진·그라데이션 위 유리 |
| `.p-btngroup` | 붙은 알약 묶음 |
| `.p-btn-col` | 버튼 + 아래 작은 설명 |
| `aria-disabled="true"` | 불투명도 .3 |
| `.p-more` / `--sm` | 22/590 글 링크 + 꺾쇠, hover .6 / 17px 파란 링크 |

## 6. 카드

1장 표 참고. 규칙: 밝은 면에서는 회색 면 카드가 기본이고, 흰 카드는 회색 바탕(`.p-section--grey`, `.p-app`) 위에서 `--raised`로만 쓴다. 테두리 카드는 요금제·설정·표처럼 정보가 빽빽한 곳에만. hover는 면 색만 바뀐다.

## 7. 제품 랜딩 (Codex 계열)

- 히어로: `section.p-art-paint` 안에 가운데 아이콘 칸(72, r20, 흰 바탕) → `.p-display` → `.p-lead--grey` → `--md` 버튼 2개(검정 + 유리) → 그 아래 `--wide` 폭 `.p-window`(위만 둥글게, 섹션 아래에 붙음).
- 로고 띠: `.p-logos__label` + `.p-logos`(회색, grayscale).
- 요금제 3열 `.p-price`, 하나만 `--featured`. 버튼은 카드 폭 가득 40px.
- 기능 `.p-feature`: 글(`.p-h4` + `.p-body.p-muted`) + 그림(`.p-feature__media.p-art-paint` 안에 `.p-window` 또는 `.p-panel--raised`). 둘째는 `--flip`.
- 쓰는 곳 4열 `.p-surface` + 작은 버튼 또는 `.p-cmd`.
- 후기 3열 `.p-quote`.
- 마지막 CTA: `section.p-art-paint.p-center` + `.p-h2` + 버튼 2개.
- 푸터는 `.p-footer-static`(6열 13px 링크).

## 8. FAQ

- 접기: `.p-faq__item > button.p-faq__q(aria-expanded) > span + svg.p-icon` + `.p-faq__a > div > p + .p-faq__links > a.p-chiplink`. 질문 20/590, 답 17/1.6 `--fg-2`, 꺾쇠 #8e8e93 90도 회전, 선은 `--rule`. 다크·밝음 모두 동작.
- 머리: `.p-faq__head`(왼쪽 제목, 오른쪽 "전체 보기" 링크).
- 펼쳐 두기(도움말 홈): `.p-qa > .p-qa__q + .p-qa__a + .p-qa__links`.

## 9. 도움말·문서

```html
<div class="p-localnav"><div class="p-localnav__in"><a class="p-localnav__title">도움말</a>
  <div class="p-searchbox p-searchbox--compact" data-p-search><label class="p-search">…<input type="search"></label><div class="p-searchpanel" hidden></div></div></div></div>
<div class="p-doc">
  <nav class="p-sidebar"><p class="p-sidebar__title">분류</p><div class="p-sidebar__list"><a aria-current="page">…</a></div></nav>
  <article><p class="p-crumb">…</p><h1 class="p-article__title">…</h1><p class="p-article__lead">…</p>
    <div class="p-article__body"><section><h2>…</h2><p>…</p></section><aside class="p-note">…</aside></div>
    <div class="p-related">…</div></article>
</div>
```
- `.p-doc`: 240 사이드바 + 80 + 720 본문, 위 56 아래 120. 사이드바는 sticky, 현재 글은 왼쪽 2px 선 + 590.
- 본문 단락 17/1.75, 소제목 26, 섹션 사이 56, 글 속 링크 #0066cc.
- 검색: `[data-p-search]` 상자 안 `input` + `.p-searchpanel`. 글 목록은 `<script type="application/json" id="p-search-index">[{"t":"제목","m":"분류 · 설명","u":"주소"}]</script>`. 패널은 흰 r18 + `--sh-pop`, 항목 r12 패딩 10 14, 제목 16/590 + 메타 14 회색 한 줄 말줄임, 화살표·엔터·Esc 동작. 결과 없으면 `.p-searchpanel__empty`.
- 큰 검색 `.p-search--lg`(60, 폭 640)는 도움말 홈 머리에.
- 분류 카드: `.p-card`(아이콘 28 → 36 → 제목 21 → 설명 16 회색 → 아래 "글 N개" 파랑). 3열 간격 16. 모바일에서는 패딩 20 r20.

## 10. 긴 글·법률

- 연구 글 머리 `.p-articlehead`(가운데, 제목 610폭, 리드 18 .5, 날짜·작성자 18).
- 본문 `.p-prose`(18/1.45, 폭 600): h2 32, h3 24, 인용 2px 선, `code`·`pre` 회색 면.
- 본문보다 넓은 그림: `figure.p-figure` + `.p-figure__media`(r58, 16:9) 또는 `--soft`(r42, 회색), `figcaption` 15 .4. 본문 안에서 넓히려면 `.p-wide`.
- 법률 `.p-legal`(712): h1 34/700, 날짜 15 .4, h2 22/700, 본문 16/1.75 rgba(0,0,0,.72), 표는 아래 선만, `.p-summary`(#f6f6f6 r20 패딩 24 28). 상단바·푸터 없이 둔다.

## 11. 앱 부품 (shadcn 계열)

- 입력 `.p-input`(40, 회색 알약 → 초점 시 흰 면 + 선 + 파란 링), `--sm`/`--lg`, 오류는 `aria-invalid="true"`. `.p-select`(꺾쇠 배경), `.p-textarea`(r18).
- 필드 `.p-field > .p-label + 입력 + .p-help`.
- `.p-check`(체크 18 r5 / 라디오), `.p-switch`(36×22 검정).
- `.p-badge`(22 알약) + `--soft --outline --accent --success --warn --danger`, 점 `.p-dot`.
- `.p-seg`(회색 알약 안 흰 선택), `.p-tabs`(밑줄). 둘 다 `role=tablist` + `role=tab` + `aria-controls` → 패널 `.p-tabpanel`.
- `.p-kbd`, `.p-avatar`(`--lg`, 겹치기 `.p-avatars`), `.p-progress`(`--v:64%`), `.p-skel`, `.p-spin`, `.p-sep`.
- 앱 껍데기 `.p-app > .p-app__side + .p-app__main`: 회색 바탕, 248 사이드바(#fafafa, 현재 메뉴는 흰 카드), 본문 위 `.p-app__top`. 900px 이하에서 사이드바가 위 가로 메뉴로. 앱 안의 검색·입력은 흰 바탕으로 바뀐다.
- 표가 넓으면 `.p-scroll`로 감싸 가로 스크롤(최소 560).

## 12. 떠 있는 층

- 메뉴: `.p-popover`(relative) 안에 버튼 `[data-p-dropdown][aria-controls]` + `.p-menu[hidden]`(흰 r18 패딩 8, 항목 r12). 바깥 클릭·Esc로 닫힘.
- 대화상자: `<dialog class="p-dialog">`(r24, 폭 440) + `__body`(28) + `__foot`(오른쪽 버튼). `[data-p-open="id"]`로 열고 `[data-p-close]` 또는 `<form method="dialog">`로 닫는다. 뒤판은 검정 40% + blur 4.
- 토스트: `pToast("메시지")` 또는 `[data-p-toast]`. 아래 가운데, 짙은 유리 알약.
- 툴팁: `.p-tip[data-tip="설명"]`(hover·focus).

## 13. 그림 자리

| 클래스 | 무엇으로 바꾸나 |
|---|---|
| `.p-art-desert` | 히어로: 파스텔 3D 캐릭터가 있는 사막·하늘 루프 영상 |
| `.p-art-sky` | 푸터: 밝은 하늘 이미지 |
| `.p-art-paint` / `--warm` / `--mint` | 제품 화면 뒤 유화 질감 그라데이션 이미지 |
| `--art-dusk` | 다크 스토리 영상(마스크 모양) |
| `.p-blob` / `--face` | 점토 캐릭터 렌더 |
| `.p-metal` / `--pill` / `--round` | 다크 타일 속 금속 사물 렌더(열쇠, 상자, 토글) |
| `.p-phone` / `--lg` / `--xl` (`__ui __bar __bubble`) | 앱 화면 캡처 |
| `.p-window` (`__bar __dot __title __body __side __main`) | 데스크톱 앱 화면 캡처 |
| `.p-showcase` | 그림 위에 창이 올라앉은 구성 |

그림이 없을 때만 이 자리를 남기고, 사용자에게 어떤 그림이 들어갈지 알린다.

## 14. 푸터

- 하늘 푸터 `.p-footer.p-art-sky`(고정, 높이 644): `<main class="p-main">`에 `margin-bottom`이 걸려 있어서 내용이 끝나면 푸터가 드러난다. 가운데 `.p-footer__cta`(44 제목 + 버튼), 아래 `.p-footer__row`(왼쪽 로고·©·소셜, 오른쪽 2열 링크 14px), 맨 아래 반쯤 잘린 블롭.
- 정적 푸터 `.p-footer-static`: 제품·앱에서. 6열 13px.

## 15. JS 속성 (`minimal-product.js`)

| 속성 | 동작 |
|---|---|
| `html.js` | 스크립트가 붙으면 추가. 등장 모션은 이때만 숨김 |
| `.p-topbar[data-autohide]`, `[data-default]` | 내려가면 숨김, 기본 테마 |
| `[data-topbar="clear/light/dark"]` | 상단바 테마 |
| `[data-p-zone]` + `[data-p-fade]` | 스크롤 배경 전환 |
| `[data-p-menu][aria-controls]` | 모바일 메뉴 열기 |
| `[data-p-dropdown][aria-controls]` | 메뉴 |
| `.p-reveal` | 스크롤 등장 |
| `.p-faq__q` | 아코디언 |
| `[data-p-pills="ms"]` | 알약 자동 진행 |
| `[role=tablist]` | 탭(화살표 키) |
| `[data-p-open]`, `[data-p-close]` | 대화상자 |
| `pToast(msg)`, `[data-p-toast]` | 토스트 |
| `[data-p-copy="텍스트"]` | 복사 + 토스트 |
| `[data-p-search]` + `#p-search-index` | 도움말 검색 |
