# .agent 문서 인덱스

이 디렉터리는 상위 AI 하네스가 frontend와 backend를 함께 다루기 위한 문서를 담습니다.

## 핵심 문서

- [숨길 캐릭터와 이미지 제작 가이드](design-docs/character-art.md) — 캐릭터 원본, 생성 프롬프트, 배너와 공통 헤더 검수 기준

- `ai_harness_guide.md`: 하네스 실행 흐름.
- `harness/project_bootstrap_guide.md`: macOS/Windows 공용 orchestration 프로젝트 생성 도구.
- `git_workflow.md`: orchestration repo, submodule, Git Flow, commit convention 운영 규칙.
- `branching_agent_docs.md`: 브랜치별 AI 문서 격리와 통합 규칙.
- `domain_development_policy.md`: 도메인 개발 전 사용자 흐름 설명과 test-first 강제 정책.
- `process/javadoc_policy.md`: backend JavaDoc 한국어 작성 기준과 완료 조건.
- `process/backend_team_tdd_checklist.md`: 백엔드 3인 담당 디렉토리, TDD 흐름, TODO, merge conflict 방지 기준. 전체 서비스 완료가 아니라 backend 완료 판단 문서입니다.
- `exec-plans/active/2026-06-22-frontend-api-integration-workboard.md`: 담당자 고정 없이 작업 ID, 상태와 브랜치/PR로 관리하는 프론트 mock 제거·API 연동 작업 보드입니다.
- `architecture_guide.md`: frontend/backend 책임 경계.
- `page_map.md`: Vue Router 기준 프론트 화면 맵.
- `functional_spec.md`: 제품 기능 명세.
- `product-specs/preference_tagging_policy.md`: 장소 태그, 선호도 계산, 50개 페르소나 스와이프 cold-start 필수 정책.
- `product-specs/product_experience_policy.md`: 홈, 회원가입 취향 수집, 여행방 투표, 지도 협업, 커뮤니티 전환의 최신 결정.
- `product-specs/tourism_source_policy.md`: 관광지 원천 DB, 콘텐츠랩 수상작 사진, S3 저장, 매칭, 이미지 노출 정책.
- `design-docs/design.md`: `frontend/` 현재 구현 기준 디자인 문서.
- `design-docs/design_system_todo.md`: 디자인 시스템 수렴과 Settings 화면 통일 작업 TODO.
- `api_spec.md`: API 경계와 백엔드 준비 기준.
- `../contracts/backend_contract_decisions.md`: DBML/OpenAPI 생성 전 확정된 백엔드 계약 결정.
- `../contracts/openapi.yaml`: OpenAPI 3.1 REST API 계약 초안.
- `generated/ui_inventory.md`: 자동 생성 워크스페이스/UI 인벤토리.
- `generated/branch_ledger.md`: 통합 브랜치에서 생성하는 브랜치 AI ledger 인덱스.

## 디렉터리

- `design-docs/`: 디자인 관련 문서. 정적 목업은 현재 보유하지 않습니다.
- `api/`: 백엔드 API 협의 명세.
- `architecture/`: frontend/backend 경계와 상위 구조.
- `frontend/`: 화면, 라우트, 컴포넌트, 스타일 기준.
- `harness/`: AI 하네스 사용법과 검증 흐름.
- `process/`: Git Flow, 브랜치 ledger, 문서 운영 절차.
- `product-specs/`: 제품 요구사항과 기능 명세.
- `quality/`: 품질 점수표.
- `references/`: 외부 참고와 하네스 철학.
- `exec-plans/`: 큰 작업의 실행 계획.
- `../contracts/`: 백엔드 DBML/OpenAPI 계약 문서.
- `../branch-ledger/`: 브랜치별 AI 문맥 기록소.

## 구조 규칙

- `.agent/docs/` 루트에는 이 `index.md`만 둡니다.
- 상세 문서는 역할별 하위 폴더에 둡니다.
- 폴더를 추가하거나 문서를 이동하면 이 색인과 해당 폴더의 `index.md`를 함께 갱신합니다.
- 반복되는 구조 규칙은 `.agent/tools/harness-check.mjs` 검사로 승격합니다.

## 초안/참고 문서 구분

- 활성 협의 초안: `api/api_spec.md`, `../contracts/openapi.yaml`
- 디자인 참고 초안: `design-docs/ui_prompt_proposal.md`
- 과거 리뷰 기록: `quality/api_spec_initial_review.md`
