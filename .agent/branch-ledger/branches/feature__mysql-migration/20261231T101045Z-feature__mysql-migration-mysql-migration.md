---
id: 20261231T101045Z-feature__mysql-migration-mysql-migration
branch: feature/mysql-migration
branchKey: feature__mysql-migration
createdAt: 2026-12-31T10:10:45.433Z
baseRef: develop
scope: orchestration
status: draft
---

# PostgreSQL에서 MySQL 8.4로 전환

## 배경

- 운영·로컬 DB를 PostgreSQL 16에서 MySQL 8.4로 바꾼다. backend의 같은 이름 브랜치와 함께 반영해야 한다.
- 전환 전 코드는 두 저장소의 `backup/postgresql` 브랜치에 남긴다(orchestration 756ea58, backend c280c57). DB 데이터는 브랜치에 들어 있지 않다.

## 변경 요약

- `compose.yaml`: `postgres` 서비스를 `mysql`로 교체하고 backend 연결 대상을 `mysql:3306`으로 변경.
- `init-demo-dump.mjs`: 도메인별 데이터베이스를 모두 지운 뒤 Flyway, MySQL용 덤프, 검증 SQL을 차례로 적용.
- `.env.example`, README, 계약 문서, `schema.dbml`, 아키텍처 그림을 MySQL 기준으로 변경. `schema.generated.dbml`은 MySQL에서 다시 생성.

## 에이전트 주의사항

- MySQL에는 schema 개념이 따로 없어 `auth`, `trip` 등이 각각 데이터베이스다. 앱 계정 권한은 backend의 `docker/mysql/init`이 첫 실행 때 준다.
- 앱 계정 이름은 `soomgil`로 고정한다.
- 데모 데이터 생성 스크립트(`backend/seeds/v2`)와 `backend/tools`의 태깅 도구는 아직 PostgreSQL 전용이다.

## develop 통합 시 반영할 내용

- backend PR을 먼저 병합하고, 그 커밋으로 서브모듈 포인터를 올린 뒤 이 브랜치를 병합한다.
- `.env`의 `DB_PORT`를 3306으로 바꾸도록 팀에 알린다.
- `compose.aws.yaml`은 외부 DB를 쓰므로 바꾸지 않았다. 운영 DB를 확인하고 `.env.aws`를 따로 바꿔야 한다.
