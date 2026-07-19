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
