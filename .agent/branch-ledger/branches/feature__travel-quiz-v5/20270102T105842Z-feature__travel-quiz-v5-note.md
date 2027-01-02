---
id: 20270102T105842Z-feature__travel-quiz-v5-note
branch: feature/travel-quiz-v5
branchKey: feature__travel-quiz-v5
createdAt: 2027-01-02T10:58:42.365Z
baseRef: develop
scope: shared
status: draft
---

# 취향 수집을 릴스형 화면으로 변경

## 배경

- 사용자가 2027-01-02에 취향 수집을 릴스처럼 사진을 넘기는 방식으로 바꿔 달라고 요청했습니다. 처음에는 가운데 버튼을 끌어 고르게 만들었다가, 같은 날 버튼 세 개로 정리했습니다.

## 변경 요약

- `SwipePage.vue`의 카드 더미를 세로 사진으로 바꾸었습니다. 위아래로 다음·이전 여행지를 오가고, PC는 9:16 사진과 정보 칸의 두 칸입니다.
- 그냥 넘긴 여행지는 `싫어요`가 아니라 본 기록(`PUT /places/{provider}/{externalPlaceId}/view`, `V64__create_user_place_views.sql`)만 남깁니다. feed는 처음 보는 곳을 먼저 내보냅니다.
- `swipe.store.ts`는 지나온 곳(`passed`)을 기억해 `back()`으로 돌아갑니다. 보드용 `nextBatch`, `selectItem`, `undoLast`는 쓰는 곳이 없어져 지웠습니다.
- 방향키는 위아래가 여행지, 좌우가 다른 사진이고 `1`·`2`·`3`이 아래 버튼 순서입니다. 사용법 안내 저장 키를 `v2`로 올려 기존 사용자에게도 한 번 더 보여 줍니다.

## 에이전트 주의사항

- 넘기기를 `싫어요`로 저장하지 않습니다. 취향 점수가 어긋나지 않게 사용자가 정한 동작입니다.
- `.photo`, `.swipe-body`처럼 `original.css`에 같은 이름이 있는 클래스는 화면을 깨뜨리므로 `reel-photo`, `place-summary`를 씁니다.
- 서버에 `V64`가 적용되기 전에는 본 기록 요청이 실패하지만 화면은 그대로 동작합니다.

## develop 통합 시 반영할 내용

- `product_experience_policy.md`, `service_requirements.md`, `backend_contract_decisions.md`, `api_spec.md`, `openapi.yaml`의 취향 수집 설명을 함께 반영했습니다.
