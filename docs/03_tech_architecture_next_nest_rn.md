# 03. Tech Architecture (Next.js + NestJS + React Native)

## 1) 권장 구조
- Monorepo: pnpm + Turborepo
- apps/web: Next.js (팬 웹)
- apps/admin: Next.js (운영 콘솔)
- apps/api: NestJS (BFF + Core API)
- apps/mobile: React Native (Expo 권장)
- packages/ui: 공통 디자인 시스템
- packages/types: 공통 타입/DTO
- packages/config: eslint/tsconfig/shared 설정

## 2) 백엔드 도메인 (NestJS)
- auth: 인증/권한/JWT/OAuth
- fandom: 아티스트, 그룹, 멤버십
- community: 게시글/댓글/리액션/신고
- chat: 아티스트 메시지, 팬 수신함
- content: 미디어 업로드, 피드, 라이브 메타
- billing: 구독/결제/영수증
- commerce-integration: 외부 샵 연동 API
- admin: 운영/모더레이션/감사로그

### 2-1) 메시지 도메인 모듈 경계 (구현 반영)
- entitlement 모듈
	- 책임: 월 구독 상태, 아티스트 선택 슬롯, 수신 권한 판단
	- 대표 기능: `getSummary`, `selectArtist`, `hasMessageEntitlement`, `listEntitledUsersForArtist`
- chat-write 모듈
	- 책임: 아티스트 메시지 작성/발송, 발송 시점 수신자 스냅샷 고정
	- 의존: entitlement 모듈
	- 대표 기능: `createMessage`, `publishNow`
- chat-read 모듈
	- 책임: 팬 인박스 조회, 읽음 처리, 미열람 카운트
	- 대표 기능: `getInbox`, `markAsRead`, `unreadCount`

권장 원칙:
- 쓰기/읽기 경로 분리 (CQRS-lite)
- entitlement는 정책과 권한 판단의 단일 소스
- publish 시점 스냅샷으로 수신 대상 고정

현재 코드 파일 맵:
- `apps/api/src/modules/entitlement`
	- `entitlement.module.ts`, `entitlement.controller.ts`, `entitlement.service.ts`, **`entitlement.repository.ts`**
	- `dto/select-artist.dto.ts`, `dto/unselect-artist.dto.ts`, `dto/entitlement-summary.dto.ts`
	- 쿼리 CRUD: `getActiveSubscription`, `getSelectedArtists`, `selectArtist`, `unselectArtist`, `getEntitledUsers`, `getSummary`
- `apps/api/src/modules/chat-write`
	- `chat-write.module.ts`, `chat-write.controller.ts`, `chat-write.service.ts`, **`chat-write.repository.ts`**
	- `dto/create-artist-message.dto.ts`, `dto/publish-artist-message.dto.ts`
	- 쿼리 CRUD: `createMessage`, `getMessageById`, `createMessageRecipients`, `getMessageRecipientCount`
- `apps/api/src/modules/chat-read`
	- `chat-read.module.ts`, `chat-read.controller.ts`, `chat-read.service.ts`, **`chat-read.repository.ts`**
	- `dto/list-inbox-query.dto.ts`, `dto/mark-as-read.dto.ts`
	- 쿼리 CRUD: `getInbox`, `getMessageDetail`, `markAsRead`, `getUnreadCount`
- **`apps/api/src/prisma.service.ts`**: PrismaClient 통합 서비스

초기 API 소유권:
- entitlement
	- `GET /entitlement/summary`
	- `POST /entitlement/select-artist`
	- `DELETE /entitlement/select-artist`
- chat-write
	- `POST /chat-write/messages`
	- `POST /chat-write/messages/publish`
- chat-read
	- `GET /chat-read/inbox`
	- `PATCH /chat-read/messages/read`
	- `GET /chat-read/unread-count`

## 3) 데이터/인프라
- DB: PostgreSQL
- Cache/Queue: Redis + BullMQ
- Object Storage: S3 호환 스토리지
- Search(선택): OpenSearch
- Realtime: WebSocket Gateway (NestJS)
- CDN: CloudFront 또는 동급

## 4) 클라이언트 전략
- Web(Next.js): SSR + ISR 혼합
- Mobile(RN): 알림/채팅 중심 UX, 오프라인 캐시(React Query)
- 상태관리: TanStack Query + 최소한의 로컬 상태

## 5) 인증/보안
- Access/Refresh 토큰 분리
- 개인정보/메시지 암호화 저장 정책
- 레이트리밋, 악성 요청 차단, 감사로그

## 6) 샵 연동 확장 설계
- integration adapter 패턴 사용
- shop provider별 커넥터 분리
- 공통 이벤트 스키마: product.updated, order.created, order.updated
- web/mobile는 통합 상품 뷰를 사용하고 결제는 provider checkout 딥링크로 시작
