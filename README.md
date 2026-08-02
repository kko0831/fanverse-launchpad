# Fanverse Launchpad

Fanverse MVP 실험과 초기 제품 개발을 위한 모노레포입니다.

## 서비스 방향

기존 팬덤 서비스의 강점을 한 서비스 안에 통합하는 구조로 설계합니다.

핵심 흐름:
- 공통 인증: 이메일 로그인, 소셜 로그인, 최초 가입 후 프로필/관심 아티스트 선택
- 아티스트 선택/진입: 사용자가 아티스트를 선택하면 해당 아티스트 페이지로 즉시 이동
- 아티스트 페이지: 공식 콘텐츠 피드, 아티스트 게시글, 답글/댓글, 공방/참여 이벤트 공지
- 향후 확장: 아티스트 1:1 DM, 공식 굿즈/앨범 쇼핑몰, 주문/결제/배송 추적

설계 원칙:
- 로그인 전 화면은 단순 소개가 아니라 진입, 가입, 선택, 권한 부여의 시작점으로 본다.
- 아티스트 허브를 중심으로 콘텐츠, 공지, 커뮤니티, 커머스를 단계적으로 확장한다.
- DM과 쇼핑몰은 처음부터 확장 가능하게 설계하되, MVP 구현은 뒤로 미룬다.

## 모듈 분리 방식

- Auth 모듈: 이메일/소셜 로그인, 세션, 토큰
- Artist Hub 모듈: 아티스트 선택, 아티스트 페이지 진입
- Content 모듈: 공식 콘텐츠, 공지, 게시글, 답글
- Event 모듈: 공방, 참여 이벤트, 모집 공지
- DM 모듈: 나중에 추가할 1:1 메시지
- Commerce 모듈: 굿즈/앨범/주문/배송

## MVP 우선순위

첫 출시 범위는 아래 순서로 잡습니다.

1. 이메일 + 소셜 로그인
2. 아티스트 선택
3. 아티스트 페이지
4. 공식 콘텐츠
5. 아티스트 게시글과 답글
6. 공방/이벤트 공지
7. 알림

MVP 제외 항목:
- 아티스트 1:1 DM
- 공식 굿즈/앨범 쇼핑몰
- 주문/결제/배송 추적

## 역할 분담

### 프론트엔드
- 로그인 전 초기화면
- 이메일/소셜 로그인
- 최초 가입 온보딩과 아티스트 선택
- 아티스트 페이지, 콘텐츠 피드, 댓글, 이벤트 공지
- 알림, 빈 상태, 오류 상태, 반응형 UI

### 백엔드
- 인증, 세션, 토큰, 소셜 로그인 연동
- 사용자, 아티스트, 선택 상태, 콘텐츠, 댓글, 이벤트 API
- 권한 판단과 비즈니스 규칙
- DM과 커머스 확장을 고려한 도메인 경계

### DB
- users, auth_accounts, artists, user_artist_selections
- artist_contents, artist_posts, post_comments, event_posts
- direct_messages, products, orders
- 발송/읽음/선택 상태의 이력과 스냅샷 관리

### 인프라
- dev/stage/prod 배포 분리
- 인증 비밀값 및 환경변수 관리
- 로그, 모니터링, 알림
- 이미지/파일 저장소, CDN, 캐시, 장애 대응

## 로그인 전 초기화면 IA

권장 진입 구조:
- 랜딩
- 서비스 소개
- 이메일 로그인
- 소셜 로그인
- 회원가입
- 약관 동의
- 프로필 입력
- 관심 아티스트 선택
- 메인 홈 또는 아티스트 페이지 진입

화면 역할:
- 랜딩: 서비스 가치와 대표 기능 소개
- 로그인: 이메일과 소셜 로그인 진입
- 회원가입: 계정 생성과 약관 동의
- 프로필 입력: 닉네임, 기본 정보 등록
- 관심 아티스트 선택: 첫 진입 후 아티스트 허브 분기

## 아티스트 페이지 구성

아티스트 페이지는 아래 영역을 하나의 허브로 묶습니다.

- 공식 콘텐츠 피드
- 아티스트 게시글
- 답글/댓글
- 공방/참여 이벤트 공지
- 추후 DM 진입 영역
- 추후 굿즈/앨범 진입 영역

## 초기 DB 스키마 초안

### 인증/사용자
- users
- auth_accounts
- sessions
- user_profiles

### 아티스트/선택
- artists
- artist_pages
- user_artist_selections

### 콘텐츠/커뮤니티
- artist_contents
- artist_posts
- post_comments
- post_reactions

### 이벤트/공지
- event_posts
- event_participants

### 확장 예정
- direct_messages
- products
- product_variants
- orders
- order_items

### 스키마 원칙
- 선택 상태는 단순 즐겨찾기가 아니라 허브 진입권처럼 관리
- 수신/게시 이력은 스냅샷 기준으로 보존
- 댓글과 이벤트는 조회량이 많으므로 인덱스 우선 설계

## 모듈 분리 방식

- Auth 모듈: 이메일/소셜 로그인, 세션, 토큰
- Artist Hub 모듈: 아티스트 선택, 아티스트 페이지 진입
- Content 모듈: 공식 콘텐츠, 공지, 게시글, 답글
- Event 모듈: 공방, 참여 이벤트, 모집 공지
- DM 모듈: 나중에 추가할 1:1 메시지
- Commerce 모듈: 굿즈/앨범/주문/배송

## 핵심 가정:
- 단일 팬덤으로 MVP를 먼저 검증
- 핵심 경험 3개 집중: 커뮤니티, 아티스트 메시지, 멤버십 결제
- web/mobile 동시 출시 + 운영 콘솔 초기 포함
- 출시 후 90일 KPI 우선 최적화: 리텐션, 결제 전환
- 샵 연동은 어댑터 구조로 확장

## 모노레포 구조
- apps/web: Next.js 팬 웹
- apps/admin: Next.js 운영 콘솔
- apps/api: NestJS API(BFF/Core)
- apps/mobile: React Native(Expo) 앱
- packages/types: 공통 도메인 타입
- packages/ui: 공통 UI 프리미티브
- packages/config: 공유 설정

## 역할별 웹 라우팅/보호 가이드

### 1) 로그인 페이지 분리 구조 (admin / fan)

현재 저장소 기준 실제 로그인 진입점:

- 팬 로그인: `apps/web/app/login/page.tsx`
- 팬 회원가입: `apps/web/app/signup/page.tsx`
- 관리자 로그인: `apps/admin/app/login/page.tsx`

권장 원칙:

- 팬/아티스트는 `apps/web`에서 공통 인증 후 role로 분기
- 운영자는 `apps/admin`에서 별도 로그인
- 관리자 계정은 공개 회원가입을 두지 않고 초대/시드 기반으로 생성

### 2) 실제 라우트 맵 (현재 파일 기준)

팬 웹 (`apps/web/app`):

- `/` -> `page.tsx`
- `/login` -> `login/page.tsx`
- `/signup` -> `signup/page.tsx`
- `/feed` -> `feed/page.tsx`
- `/community` -> `community/page.tsx`
- `/community/new` -> `community/new/page.tsx`
- `/community/[postId]` -> `community/[postId]/page.tsx`
- `/messages` -> `messages/page.tsx`
- `/messages/[messageId]` -> `messages/[messageId]/page.tsx`
- `/membership` -> `membership/page.tsx`
- `/membership/status` -> `membership/status/page.tsx`
- `/me` -> `me/page.tsx`
- `/me/notifications` -> `me/notifications/page.tsx`

관리자 웹 (`apps/admin/app`):

- `/` -> `page.tsx`
- `/login` -> `login/page.tsx`
- `/dashboard` -> `dashboard/page.tsx`
- `/content` -> `content/page.tsx`
- `/moderation` -> `moderation/page.tsx`
- `/membership` -> `membership/page.tsx`

### 3) middleware 기반 role 리다이렉트 플로우

현재 적용 파일:

- 팬 웹 middleware: `apps/web/middleware.ts`
- 관리자 웹 middleware: `apps/admin/middleware.ts`

사용 쿠키:

- `fanverse_refresh_token` (httpOnly, 인증 여부 판단)
- `fanverse_role` (`ADMIN` / `ARTIST` / `FAN`)

발급 지점:

- `apps/api/src/modules/auth/auth.controller.ts`
	- 로그인/회원가입/리프레시 성공 시 refresh_token 쿠키 발급
	- role 쿠키 발급
	- 로그아웃/토큰 오류 시 쿠키 정리

리다이렉트 규칙:

1. `apps/web/middleware.ts`
- 공개 경로: `/`, `/login`, `/signup`
- 비공개 경로에서 refresh_token 없으면 `/login?next=...`로 이동
- role이 `ADMIN`이면 팬 웹 보호 경로 접근 시 `/`로 이동

2. `apps/admin/middleware.ts`
- 보호 경로: `/dashboard`, `/content`, `/moderation`, `/membership`
- refresh_token 없으면 `/login`으로 이동
- role이 `ADMIN`이 아니면 `/login`으로 이동

권장 보완:

- middleware는 1차 게이트로만 사용
- 최종 권한 검증은 API Guard/서버 로직에서 role을 재검증

### 4) 로그인 후 role 분기 기준 (권장)

1. `ADMIN` -> `apps/admin`의 `/dashboard`
2. `ARTIST` -> `apps/web`의 아티스트 허브 라우트 (추가 예정)
3. `FAN` -> `/feed` 또는 온보딩 후 라우트

초기에는 팬/아티스트를 하나의 `apps/web`에서 운영하고, 아티스트 운영 기능이 커질 때 별도 앱(`apps/artist`) 분리를 검토합니다.

### 5) pnpm EPERM 회피용 재시도 절차 (Windows)

`ERR_PNPM_LINKING_FAILED` / `EPERM: operation not permitted, lstat ...` 발생 시:

1. 실행 중 프로세스 종료

```bash
# dev 서버/타입체크/에디터 내 터미널 실행 중 작업 종료
# (필요 시 작업 관리자에서 node.exe 프로세스 정리)
```

2. 웹 앱 경로에서 단일 패키지 재설치

```bash
cd apps/web
pnpm add @tanstack/react-query
```

3. 실패 시 store 정리 후 재설치

```bash
pnpm store prune
pnpm install
pnpm --filter @fanverse/web add @tanstack/react-query
```

4. Windows 파일 잠금 이슈 지속 시

```bash
# VS Code 완전 종료 후 새 터미널에서
pnpm install
```

5. 마지막 검증

```bash
pnpm typecheck
```

추가 팁:

- OneDrive 동기화 폴더에서 파일 잠금이 잦으면, 프로젝트를 비동기화 경로로 옮기면 안정적입니다.
- 관리자 권한 터미널 1회 실행이 잠금 문제 완화에 도움이 되는 경우가 있습니다.

## 폴더/라우트 리팩토링 체크리스트

아래 체크리스트는 현재 저장소 상태(`apps/web`, `apps/admin`, `apps/api`)를 기준으로 바로 실행 가능한 순서입니다.

### A. 사전 점검

- [ ] 현재 라우트/파일 목록 동결 (리팩토링 기간 동안 신규 페이지 추가 중지)
- [ ] 인증 쿠키 이름 확인: `fanverse_refresh_token`, `fanverse_role`
- [ ] 리팩토링 브랜치 분리 생성 (`refactor/role-routing` 권장)
- [ ] `pnpm typecheck` 기준선 기록

### B. 로그인 화면 분리 정리

- [ ] 팬 로그인 유지: `apps/web/app/login/page.tsx`
- [ ] 팬 회원가입 유지: `apps/web/app/signup/page.tsx`
- [ ] 관리자 로그인 유지/고도화: `apps/admin/app/login/page.tsx`
- [ ] 관리자 로그인에서 회원가입/소셜 버튼 제거 (운영자 전용 문구 명시)
- [ ] 팬 로그인은 온보딩 문구/아티스트 선택 동선 노출

### C. 팬 웹 라우트 네임스페이스 정리 (권장)

현재 `apps/web/app` 하위 라우트를 단계적으로 `/fan/*` 네임스페이스로 수렴:

- [ ] `/feed` -> `/fan/feed`
- [ ] `/community` -> `/fan/community`
- [ ] `/community/new` -> `/fan/community/new`
- [ ] `/community/[postId]` -> `/fan/community/[postId]`
- [ ] `/messages` -> `/fan/messages`
- [ ] `/messages/[messageId]` -> `/fan/messages/[messageId]`
- [ ] `/membership` -> `/fan/membership`
- [ ] `/membership/status` -> `/fan/membership/status`
- [ ] `/me` -> `/fan/me`
- [ ] `/me/notifications` -> `/fan/me/notifications`
- [ ] 기존 경로는 임시 redirect 또는 링크 교체로 점진 이전

### D. 아티스트 전용 라우트 초안 추가

- [ ] `apps/web/app/artist/dashboard/page.tsx` 생성
- [ ] `apps/web/app/artist/content/page.tsx` 생성
- [ ] `apps/web/app/artist/messages/page.tsx` 생성
- [ ] `apps/web/app/artist/schedule/page.tsx` 생성
- [ ] 아티스트 role 사용자 기본 진입점을 `/artist/dashboard`로 지정

### E. middleware 분기 고도화

- [ ] 팬 웹 middleware 유지: `apps/web/middleware.ts`
- [ ] 관리자 middleware 유지: `apps/admin/middleware.ts`
- [ ] 팬 웹에서 `role === ADMIN` 접근 차단 로직 확인
- [ ] 관리자 웹에서 `role !== ADMIN` 차단 로직 확인
- [ ] 로그인 페이지 접근 시 role 기반 역리다이렉트 점검
- [ ] `next` 쿼리 파라미터 유지 여부 점검

### F. 백엔드 응답 계약 정리

- [ ] `POST /auth/email/login` 응답에 `user.role` 포함 확인
- [ ] `POST /auth/social/login` 응답에 `user.role` 포함 확인
- [ ] `POST /auth/signup` 응답에 `user.role` 포함 확인
- [ ] `POST /auth/refresh` 후 role 쿠키 재발급 정책 확인
- [ ] `POST /auth/logout` 시 refresh/role 쿠키 모두 삭제 확인

### G. 프론트 링크/네비게이션 일괄 수정

- [ ] 랜딩/헤더/사이드바 링크를 신규 네임스페이스로 교체
- [ ] 하드코딩된 href 문자열 전수 검색 후 수정
- [ ] role별 기본 홈 버튼 분기 처리

### H. 품질 검증

- [ ] 팬 비로그인 상태에서 보호 경로 접근 시 `/login` 리다이렉트 확인
- [ ] 관리자 비로그인 상태에서 `/dashboard` 접근 시 `/login` 리다이렉트 확인
- [ ] FAN 계정으로 관리자 경로 접근 차단 확인
- [ ] ADMIN 계정으로 팬 보호 경로 접근 차단 확인
- [ ] ARTIST 계정 로그인 후 아티스트 대시보드 진입 확인
- [ ] `pnpm typecheck` 통과

### I. 배포 전 정리

- [ ] README 라우트 맵 최신화
- [ ] 변경된 경로 목록을 PR 본문에 첨부
- [ ] 기존 경로 제거 시점(redirect 종료일) 명시
- [ ] QA 체크 결과(역할별) 기록

### J. 권장 커밋 분리 단위

- [ ] 1차: 라우트 파일 이동/생성
- [ ] 2차: middleware/role 분기 반영
- [ ] 3차: 링크/내비게이션 교체
- [ ] 4차: README/문서 업데이트

## 문서 맵
- docs/01_product_strategy.md: 제품 전략과 포지셔닝
- docs/02_mvp_scope.md: MVP 범위 및 기능 우선순위
- docs/03_tech_architecture_next_nest_rn.md: 기술 아키텍처 제안
- docs/04_rollout_roadmap.md: 단계별 출시 로드맵
- docs/05_name_ideas.md: 서비스 네이밍 후보 및 추천
- docs/06_mvp_screens_domain_model.md: MVP 화면/도메인 모델 정의서
- docs/07_shop_adapter_interface_spec.md: 샵 연동 인터페이스/API 이벤트 스키마
- docs/08_outsourcing_practice_template.md: 외주 연습용 클라이언트/서버/DB 기획서 템플릿
- docs/09_outsourcing_practice_example.md: 템플릿을 채운 실제 예시 문서
- docs/10_outsourcing_practice_client.md: 클라이언트 전용 분리 문서
- docs/11_outsourcing_practice_server.md: 서버 전용 분리 문서
- docs/12_outsourcing_practice_db.md: DB 전용 분리 문서
- docs/13_mvp_screen_list.md: MVP 화면 목록
- docs/14_wireframe_ia.md: 화면별 와이어프레임 IA
- docs/15_db_erd_draft.md: 초기 DB ERD 초안
- docs/16_api_implementation_design.md: 실제 구현용 API 설계서
- docs/17_db_prisma_implementation_design.md: 실제 구현용 DB / Prisma 설계서
- docs/18_api_module_draft.md: NestJS 모듈 / 컨트롤러 / DTO 초안
- docs/19_prisma_schema_draft.md: Prisma schema 초안
- docs/17_db_prisma_implementation_design.md: 실제 구현용 DB / Prisma 설계서

## API 모듈 경계 (메시지/구독)
- modules/entitlement: 멤버십/아티스트 선택 슬롯/수신 권한 판단
- modules/chat-write: 아티스트 메시지 작성/발송(수신자 스냅샷 생성)
- modules/chat-read: 팬 인박스 조회/읽음 처리/안읽음 카운트

실제 생성된 템플릿 파일:
- apps/api/src/modules/entitlement
	- entitlement.module.ts
	- entitlement.controller.ts
	- entitlement.service.ts
	- entitlement.repository.ts ✅
	- dto/select-artist.dto.ts
	- dto/unselect-artist.dto.ts
	- dto/entitlement-summary.dto.ts
- apps/api/src/modules/chat-write
	- chat-write.module.ts
	- chat-write.controller.ts
	- chat-write.service.ts
	- chat-write.repository.ts ✅
	- dto/create-artist-message.dto.ts
	- dto/publish-artist-message.dto.ts
- apps/api/src/modules/chat-read
	- chat-read.module.ts
	- chat-read.controller.ts
	- chat-read.service.ts
	- chat-read.repository.ts ✅
	- dto/list-inbox-query.dto.ts
	- dto/mark-as-read.dto.ts
- apps/api/src/prisma.service.ts ✅ (Prisma ORM 통합)

연결 상태:
- app.module.ts에 EntitlementModule, ChatWriteModule, ChatReadModule import/등록 완료
- PrismaService 생성 및 모듈별 주입 완료
- Repository 패턴: Service → Repository → PrismaService 의존성 체인 완성
- class-validator, class-transformer 의존성 반영 완료
- TypeScript 타입체크 완료 ✅

초기 엔드포인트:
- entitlement
	- GET /entitlement/summary?userId={id}
	- POST /entitlement/select-artist
	- DELETE /entitlement/select-artist
- chat-write
	- POST /chat-write/messages
	- POST /chat-write/messages/publish
- chat-read
	- GET /chat-read/inbox?userId={id}
	- PATCH /chat-read/messages/read
	- GET /chat-read/unread-count?userId={id}

## 시작하기

### 1) 의존성 설치
```bash
pnpm install
```

### 앱별 env 로딩 우선순위
- Next.js 앱(`apps/web`, `apps/admin`)은 `.env.local` 값을 우선 사용합니다.
- 공통 기본값은 루트 `.env.example`을 기준으로 맞추고, 로컬 실행 값은 각 앱의 `.env.local`에서 관리하세요.
- 현재 파일:
	- `apps/web/.env.local`
	- `apps/admin/.env.local`

### 2) 전체 개발 서버 실행
```bash
pnpm dev
```

### 3) 앱별 실행
```bash
pnpm dev:web
pnpm dev:admin
pnpm dev:api
pnpm dev:mobile
```

### 4) 관리자 계정 1명 seed 생성
사전 준비: `apps/api/.env`에 아래 값을 추가하세요.

```bash
ADMIN_SEED_EMAIL=admin@example.com
ADMIN_SEED_PASSWORD=ChangeMe1234!
ADMIN_SEED_NICKNAME=super-admin
```

실행 명령:

```bash
# 루트에서 실행
pnpm --filter @fanverse/api run seed:admin

# 또는 apps/api에서 실행
pnpm run seed:admin
```

동작 요약:
- `users`에 이메일 기준 upsert
- `auth_accounts`에 `provider=email`, `providerAccountId=email`, `passwordHash=bcrypt hash` 저장
- `user_profiles` 보장 생성

### 5) 생성 검증 쿼리 (DBeaver / SQL)
```sql
SELECT
	u.id,
	u.email,
	u.nickname,
	u.role,
	a.provider,
	a."providerAccountId",
	CASE WHEN a."passwordHash" IS NULL THEN 'N' ELSE 'Y' END AS has_password_hash,
	p.id AS profile_id
FROM users u
LEFT JOIN auth_accounts a ON a.user_id = u.id
LEFT JOIN user_profiles p ON p.user_id = u.id
WHERE u.email = 'admin@example.com';
```

정상 기대값:
- `role = ADMIN`
- `provider = email`
- `provider_account_id = admin@example.com`
- `has_password_hash = Y`
- `profile_id`가 NULL이 아님

## Git/GitHub 초기화 (저장소 없음 기준)

```bash
git init
git add .
git commit -m "chore: initialize fanverse monorepo scaffold"
```

GitHub에서 새 빈 저장소를 만든 뒤 아래를 실행합니다.

```bash
git remote add origin https://github.com/<your-account>/<your-repo>.git
git branch -M main
git push -u origin main
```

## 초기 검증 KPI (출시 후 90일)
- D1 Retention >= 35%
- D30 Retention >= 12%
- 월 결제 전환율 >= 3%
- WAU/MAU >= 0.55
