# NeurIPS 2026 for Science · MLSC

MLSC 연구실을 위한 NeurIPS 2026 논문 가이드와 시드니 현장 일정입니다.

**사이트 주소:** https://chanyoung4math.github.io/neurips2026-SciML/

## 최초 공개 설정

저장소의 [Settings → Pages](https://github.com/chanyoung4math/neurips2026-SciML/settings/pages)에서 아래 값을 선택하고 **Save**를 누릅니다.

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/(root)**

별도 빌드나 패키지 설치가 필요 없는 정적 HTML 사이트입니다. Pages가 활성화된 뒤에는 main에 반영한 수정이 사이트에 배포됩니다.

## 구성

- SciML·QML·GMs for Science·Robotics 관심 논문과 초록 검토 후보 (12월 9일 오전 포스터 후보 40편)
- 확인된 Oral / Spotlight 필터와 VLA · Robotics 추가 2편
- 논문 검색·개최 도시 필터·브라우저별 관심 논문 저장
- 논문 제목을 클릭하면 해당 논문의 공식 포스터 페이지로 이동
- 12월 6–12일 시드니 추천 일정, 예찬·찬영 발표 고정
- 구두발표 일정 추가, 날짜별 관심 포스터 목록(제목·공식 URL·보드 번호), 일정 제외·복원
- 현재 선택한 일정의 `.ics` 다운로드 (Google Calendar / Apple Calendar / Outlook 가져오기)
- ICC Sydney / Hilton Sydney 구글 지도 및 도보 길찾기
- 검은 우주 테마, 첫 진입 애니메이션만 사용, reduced-motion 지원
- 영어 중심 제목·버튼과 EN/KO 논문 설명, 가독성을 위한 데스크톱 2열 카드
- NeurIPS Sydney 공식 홈페이지·캘린더와 찬영 NVQLS 프로젝트 홈페이지 링크

추가 일정과 관심 논문은 각자의 브라우저 `localStorage`에 보관됩니다. 다른 기기나 연구실 인원에게 자동 동기화되지 않습니다. 공유 기본 일정을 바꾸려면 `data.js`를 수정하세요.

## 정보 업데이트

[data.js](data.js)의 `window.NEURIPS_DATA`만 수정하면 논문과 일정이 함께 바뀝니다.

| 필드 | 내용 |
|---|---|
| `updatedAt` | 마지막 확인일 `YYYY-MM-DD` |
| `papers` | 추천 논문, 카테고리, 발표 등급, 이유, 논문·근거 링크 |
| `highlights` | 추천 목록 밖에서 추가할 검증된 Oral / Spotlight 논문 |
| `lab` | 연구실 발표 카드 |
| `events` | 공유 기본 일정 |
| `notes` | 분야별 범위 설명 |

한국어 논문 설명은 `reason`, 영어 설명은 `reasonEn`에 기록합니다. 주석은 `note` / `noteEn`, 분야 안내는 `notes` / `notesEn`, 행사 설명은 `description` / `descriptionEn`을 사용합니다. 영어 행사명은 `titleEn`, 시간표의 짧은 이름은 `shortTitleEn`입니다. `projectUrl`을 넣으면 프로젝트 홈페이지 링크를 표시합니다. 두 언어 설명은 카드와 상세 창에 함께 표시됩니다.

`posterUrl`은 제목을 클릭할 때 열리는 해당 논문의 NeurIPS 공식 포스터 페이지입니다. 숫자 ID는 포스터 보드 번호와 다릅니다. 기존 `url`은 논문·저자 자료 링크로 유지합니다. `posterSource`는 제목과 공식 페이지 ID를 대조한 공개 프로그램 색인의 출처입니다.

논문에는 `id`, `category` (`sciml`, `gmsci`, `qml`, `robotics`), `title`, `tier`, `reason`, `url`, `sourceUrl`, `tierSource`, `city`를 사용합니다. Sydney 일정 추가를 지원하려면 `date`, `start`, `end`, `room`도 필요합니다. `board`는 포스터 보드 번호입니다.

논문의 `date/start/end`는 해당 `sessionType`의 공식 시간입니다. `sessionType` 생략 시 포스터로 취급합니다. 포스터 외 별도 구두발표가 있으면 `oral` 객체에 날짜·시작·종료·방을 넣으세요. Oral이 기본인 논문의 포스터 정보는 `poster` 객체에 기록할 수 있습니다. 다른 도시의 발표 시각은 현장 일정으로 가져오지 않습니다.

일정의 `start/end`는 **추천 참석 시간**, `officialStart/officialEnd`는 **공식 세션 시간**입니다. Sydney 현지 AEDT(UTC+11)의 `HH:MM`을 사용하세요. 시간표 범위는 12월 6–12일, 매일 08:00–23:00입니다. 화면과 ICS에서 빈 구간은 휴식으로 자동 채웁니다. 공개 휴식 블록에는 구매 목적·이동 장소 등 개인 상세를 기록하지 않습니다. `paperId`로 논문과 연결하면 중복 추가를 막습니다. `pinned: true`는 고정 연구실 발표에 사용합니다.

새 논문은 [Issue로 제안](https://github.com/chanyoung4math/neurips2026-SciML/issues/new)할 수도 있습니다. 사이트에 즉시 반영되지는 않으며 관리자가 내용을 확인하고 `data.js`를 수정합니다.

## 선정 및 출처 원칙

연구실 관심사 중심의 큐레이션입니다. 최초 선정은 2026년 11월 29일, Session 3 후보 확장은 2026년 12월 9일 기준입니다. 학회 전체 관련 논문이나 모든 Oral·Spotlight를 전수 조사한 목록은 아닙니다. 일정은 변경될 수 있으므로 행사 당일 공식 프로그램을 확인하세요.

### 12월 9일 오전 Poster Session 3

[제목·초록 검토 목록](memo/Dec9-PosterSession3.md): 공개 프로그램 사본 1,051건에서 관련 후보를 검색·검토해, 기존 9편에 31편을 추가한 **40편**입니다. 양자 관련 11편, PDE 방법·응용 18편, PDE 인접 연구 7편, 기존 기타 관심 후보 4편을 포함합니다. 직접 솔버와 인접 분야를 표시하며 소수 추천 제한을 두지 않습니다. 공식 페이지의 직접 접근은 차단되어, 최신 전체 목록의 완전성은 보장하지 않습니다.

날짜별 포스터 목록과 논문 카드는 **#S번호의 숫자순**으로 표시합니다. Session 3의 공식 링크는 `/loc/sydney/session/137647`로 수정했고, 개인 방문 시간 10:15–12:15와 세션 시간 10:00–13:00을 구분합니다.

- [공식 전체 Schedule](https://neurips.cc/Conferences/2026/Schedule): 도시, 날짜, 시간, 방, 포스터 번호 확인.
- [Sydney Calendar](https://neurips.cc/virtual/2026/loc/sydney/calendar): 현장 일정 확인.
- [Poster Instructions](https://neurips.cc/Conferences/2026/PosterInstructions): Spotlight는 포스터의 honor tag이며 일반 포스터 세션에서 발표합니다. 별도의 구두발표 시각으로 만들지 않습니다.
- Oral·Spotlight 등급은 카드의 배지를 누르면 근거를 열 수 있습니다. `Poster`는 포스터 세션이 확인되었다는 뜻이며 Spotlight 비선정을 단정하지 않습니다. QML Oral·Spotlight 선정은 이번 조사에서 확인하지 못했습니다.
- 전문 링크를 확인하지 못한 일부 논문은 저자 출판 목록으로 연결하고 카드에 표시했습니다.
- QML 목록의 neural quantum states, QEC 등은 AI-for-Quantum 인접 분야로 구분했습니다.
- [Venue information](https://neurips.cc/Conferences/2026/VenueInformation)의 Level 4 / Halls 5–7은 전시업체 안내 구역입니다. 메인 포스터는 공식 일정의 Hall 1–4를 따릅니다.
- 호텔은 [Hilton Sydney](https://www.hilton.com/en/hotels/sydhitw-hilton-sydney/), 488 George Street입니다.

## 파일과 점검

`index.html` / `style.css` / `app.js`는 화면과 상호작용, `core.js`는 시간 겹침 배치와 ICS 출력을 담당합니다. `data.js`와 함께 같은 폴더에 두세요. `.nojekyll`은 정적 파일 그대로 게시하도록 합니다.

Node.js가 있는 환경에서 다음을 실행하면 시간대 변환, 일정 충돌 배치, 데이터 무결성, ICS UTF-8 줄 길이를 확인합니다.

```sh
node tests/core.test.cjs
```

CSS/DOM 정적 검토 및 위 동작 검증을 수행했습니다. 실브라우저 시각 검증은 별도로 필요합니다. 외부 Google Maps는 네트워크·쿠키 설정에 따라 표시가 제한될 수 있으며 도보 길찾기 링크로도 열 수 있습니다.

GM 추천은 날씨 예측을 우선으로 재선정했습니다. STRATA는 결정론적 비교 모델, PhysMetrics.Weather와 OroPrecipBench는 평가용 논문으로 표시합니다. 기존 추천에서 제외된 논문은 `archivedPapers`에 남겨 이전 관심 표시와 개인 추가 일정을 유지합니다. 공식 포스터 제목은 최신 공개 프로그램과 대조했습니다.


날짜별 포스터 목록은 기존 추천과 브라우저에 저장한 논문에서 해당 날짜의 포스터를 모읍니다. 개별 포스터 방문은 새 시간표 블록으로 추가하지 않습니다. 확장된 Session 3 목록은 방문 후보 풀로, 전부 방문하거나 각 편에 20–30분을 배정한 계획이 아닙니다. 기존 개별 포스터 추가 항목도 후보 목록에 유지합니다. 세션 선택이 필요한 일정은 `links` 배열에 각 공식 URL을 넣습니다.

## 식사 기록

[시드니 식사 장소와 메뉴](memo/Meals.md) — 12월 5–7일 실제 식사 기록. 메뉴와 실제 시각이 미기록인 항목은 추후 보완합니다.

