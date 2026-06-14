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
- CommunityPost
- CommunityComment
- ArtistMessage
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

## 5) 90일 KPI 데이터 포인트
- Activation: 가입 후 24시간 내 첫 게시글/댓글/메시지 열람 여부
- Retention: D1, D7, D30
- Monetization: 월 결제 전환율, 구독 유지율
- Engagement: WAU/MAU, 메시지 오픈율
