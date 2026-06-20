# Fanverse Launchpad

Fanverse MVP 실험과 초기 제품 개발을 위한 모노레포입니다.

핵심 가정:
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
