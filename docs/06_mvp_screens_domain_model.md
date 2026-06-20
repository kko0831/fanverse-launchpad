# 06. MVP 화면/도메인 모델 정의서 (Fanverse)

## 1) 전제
- 검증 단위: 팬덤 1개(단일 아티스트/그룹)
- 핵심 경험: 커뮤니티, 아티스트 메시지, 멤버십 결제
- 동시 출시: web + mobile + admin console

## 2) MVP 화면 정의

### 2.1 팬 웹/모바일 공통
1. 온보딩/인증
- 화면: Splash, Login, Sign Up, OAuth Callback
- 목적: 가입/로그인, 기본 프로필 생성

2. 홈 피드
- 화면: Home Feed
- 목적: 아티스트 포스트/커뮤니티 인기글 노출

3. 커뮤니티
- 화면: Community List, Post Detail, Write Post
- 목적: 게시글/댓글/좋아요/신고

4. 아티스트 메시지
- 화면: Artist Message Inbox, Message Detail
- 목적: 구독자 대상 메시지 수신, 읽음 처리

5. 멤버십
- 화면: Membership Plan, Checkout Redirect, Subscription Status
- 목적: 월 구독 결제 및 상태 확인

6. 마이
- 화면: My Profile, Notification Settings
- 목적: 기본 프로필/알림 관리

### 2.2 운영 콘솔(admin)
1. 대시보드
- KPI: DAU, D1/D7/D30 Retention, 결제 전환율

2. 콘텐츠 운영
- 아티스트 포스트 작성/예약/삭제

3. 커뮤니티 모더레이션
- 신고 큐, 제재 처리, 감사 로그

4. 멤버십 운영
- 플랜 가격/혜택 관리, 구독 상태 조회

## 3) 도메인 모델 (MVP)

### 3.1 핵심 엔티티
- Fandom
- Artist
- FanUser
- ArtistSelection
- CommunityPost
- CommunityComment
- ArtistMessage
- MessageRecipient
- MembershipPlan
- Subscription
- Payment
- Report
- ModerationAction

### 3.2 엔티티 요약 속성

#### Fandom
- id (UUID)
- name
- locale
- status (active/inactive)

#### Artist
- id (UUID)
- fandomId (FK)
- displayName
- profileImageUrl

#### FanUser
- id (UUID)
- email
- nickname
- countryCode
- createdAt

#### CommunityPost
- id (UUID)
- fandomId (FK)
- authorUserId (FK)
- body
- mediaUrls[]
- likeCount
- commentCount
- createdAt

#### CommunityComment
- id (UUID)
- postId (FK)
- authorUserId (FK)
- body
- createdAt

#### ArtistMessage
- id (UUID)
- fandomId (FK)
- artistId (FK)
- title
- body
- sentAt

#### ArtistSelection
- id (UUID)
- userId (FK)
- artistId (FK)
- active (boolean)
- selectedAt

#### MessageRecipient
- id (UUID)
- messageId (FK)
- userId (FK)
- deliveredAt
- readAt (nullable)

#### MembershipPlan
- id (UUID)
- fandomId (FK)
- name
- priceKRW
- billingCycle (monthly)

#### Subscription
- id (UUID)
- userId (FK)
- membershipPlanId (FK)
- status (active/past_due/canceled)
- startedAt
- endedAt (nullable)

#### Payment
- id (UUID)
- userId (FK)
- subscriptionId (FK)
- amountKRW
- provider
- status (paid/failed/refunded)
- paidAt

#### Report
- id (UUID)
- reporterUserId (FK)
- targetType (post/comment/user)
- targetId
- reason
- status (open/closed)
- createdAt

#### ModerationAction
- id (UUID)
- reportId (FK)
- adminUserId
- actionType (hide/warn/suspend)
- note
- createdAt

## 4) 핵심 유즈케이스
1. 팬이 커뮤니티 글을 작성한다.
2. 아티스트가 메시지를 발행하고 구독자가 수신한다.
3. 팬이 멤버십을 구독하고 결제 완료 후 구독 상태가 활성화된다.
4. 신고 접수 후 운영자가 모더레이션 조치를 수행한다.

### 4.1 모듈 경계 기준 유즈케이스 분해
- entitlement
	- 구독 상태와 아티스트 선택 슬롯을 계산한다.
	- 발송 시점 기준 수신 가능 대상 리스트를 산출한다.
- chat-write
	- 아티스트 메시지를 작성/발송한다.
	- entitlement 결과를 사용해 수신자 스냅샷(`MessageRecipient`)을 생성한다.
- chat-read
	- 팬 인박스를 조회한다.
	- 메시지 읽음 상태를 갱신한다.

## 5) 90일 KPI 데이터 포인트
- Activation: 가입 후 24시간 내 첫 게시글/댓글/메시지 열람 여부
- Retention: D1, D7, D30
- Monetization: 월 결제 전환율, 구독 유지율
- Engagement: WAU/MAU, 메시지 오픈율

## 6) 데이터베이스 & 리포지토리 계층

### 6.1 Prisma 스키마 (PostgreSQL)
마이그레이션: `apps/api/prisma/migrations/20260621012552_add_entitlement_and_messages/`

**주요 테이블:**
- `fandoms` - 팬덤 정보
- `artists` - 아티스트 (FK: fandoms)
- `users` - 팬 사용자
- `artist_selections` - 아티스트 선택 슬롯 (FK: users, artists / Unique: [userId, artistId])
- `artist_messages` - 아티스트 메시지 (FK: fandoms, artists)
- `message_recipients` - 메시지 수신자 스냅샷 (FK: artist_messages, users / Unique: [messageId, userId])
- `membership_plans` - 멤버십 플랜 (FK: fandoms)
- `subscriptions` - 팬 구독 (FK: users, membership_plans / Index: [userId, status])
- `payments` - 결제 기록 (FK: users, subscriptions)
- `community_posts` - 게시글 (FK: fandoms, users)
- `community_comments` - 댓글 (FK: community_posts, users)
- `reports` - 신고 (FK: users)
- `moderation_actions` - 모더레이션 조치 (FK: reports, users)

### 6.2 리포지토리 패턴 구현

#### EntitlementRepository
파일: `apps/api/src/modules/entitlement/entitlement.repository.ts`

**메서드:**
- `getActiveSubscription(userId)` → Subscription | null
  - WHERE: status = 'ACTIVE' AND endedAt IS NULL
- `getSelectedArtists(userId)` → ArtistSelection[]
  - WHERE: userId AND active = true AND endedAt IS NULL
  - INCLUDE: artist
- `selectArtist(userId, artistId)` → ArtistSelection
  - UPSERT with composite unique key [userId, artistId]
- `unselectArtist(userId, artistId)` → ArtistSelection
  - UPDATE: active = false, endedAt = now()
- `getEntitledUsers(artistId, limit, cursor)` → {userIds: string[], nextCursor: string|null}
  - 활성 선택 + 활성 구독 필터링
  - Cursor 기반 페이징 (limit: 1000)
- `getSummary(userId)` → EntitlementSummaryDto
  - 구독 계획 + 슬롯 정보 집계

#### ChatWriteRepository
파일: `apps/api/src/modules/chat-write/chat-write.repository.ts`

**메서드:**
- `createMessage(data)` → ArtistMessage
  - INSERT: fandomId, artistId, title, body, sentAt
- `getMessageById(messageId)` → ArtistMessage | null
- `createMessageRecipients(messageId, userIds[])` → {count: number}
  - BATCH INSERT: MessageRecipient (skipDuplicates: true)
  - 발송 시점의 수신자 스냅샷 고정
- `getMessageRecipientCount(messageId)` → number
  - COUNT MessageRecipient WHERE messageId

#### ChatReadRepository
파일: `apps/api/src/modules/chat-read/chat-read.repository.ts`

**메서드:**
- `getInbox(userId, limit, cursor)` → {items[], nextCursor}
  - SELECT * FROM message_recipients WHERE userId
  - ORDER BY deliveredAt DESC
  - INCLUDE: message (artist relations)
  - Cursor 기반 페이징
- `getMessageDetail(userId, messageId)` → MessageRecipient (with message detail)
  - Composite unique key: [messageId, userId]
- `markAsRead(userId, messageId)` → MessageRecipient
  - UPDATE: readAt = now()
- `getUnreadCount(userId)` → number
  - COUNT MessageRecipient WHERE userId AND readAt IS NULL

### 6.3 Service 계층과의 통합

**EntitlementService:**
- `getSummary()` → Repository.getSummary()로 위임
- `selectArtist()` / `unselectArtist()` → Repository 메서드 호출
- `hasMessageEntitlement()` → Subscription + Selection 조회 결과로 판정
- `listEntitledUsersForArtist()` → Repository.getEntitledUsers() 호출 (발송 시점의 수신자 스냅샷)

**ChatWriteService:**
- `createMessage()` → ChatWriteRepository.createMessage()
- `publishNow()` → 
  1. EntitlementService.listEntitledUsersForArtist() 호출 (수신자 조회)
  2. ChatWriteRepository.createMessageRecipients() 호출 (스냅샷 고정)

**ChatReadService:**
- `getInbox()` → ChatReadRepository.getInbox()
- `markAsRead()` → ChatReadRepository.markAsRead()
- `unreadCount()` → ChatReadRepository.getUnreadCount()

### 6.4 마이그레이션 실행 (필수)
```bash
# PostgreSQL 데이터베이스 필요
cd apps/api
pnpm prisma migrate dev

# SQL 마이그레이션 파일은 이미 생성됨:
# apps/api/prisma/migrations/20260621012552_add_entitlement_and_messages/migration.sql
```

### 6.5 타입 안정성
- TypeScript `tsc --noEmit` 통과 ✅
- Prisma 생성 클라이언트 타입 자동 동기화
- NestJS DI 패턴으로 느슨한 결합 유지
