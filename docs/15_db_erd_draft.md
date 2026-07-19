# 15. 초기 DB ERD 초안

## 1) 목적
- 이 문서는 통합 팬덤 서비스의 초기 데이터 모델을 ERD 관점에서 정리합니다.
- MVP에서 필요한 최소 테이블과 향후 확장 테이블의 경계를 함께 보여줍니다.

## 2) 설계 원칙
- 인증, 아티스트, 콘텐츠, 댓글, 공지, 알림은 도메인별로 분리한다.
- 아티스트 선택은 허브 진입권 개념으로 관리한다.
- 발행된 콘텐츠와 수신 기록은 스냅샷 기준으로 보존한다.
- DM과 커머스는 별도 도메인으로 확장 가능하게 만든다.

## 3) MVP 테이블

### 3.1 users
- id
- email
- nickname
- role
- createdAt
- updatedAt

### 3.2 auth_accounts
- id
- userId
- provider
- providerAccountId
- createdAt

### 3.3 artists
- id
- fandomId
- displayName
- profileImageUrl
- createdAt
- updatedAt

### 3.4 user_artist_selections
- id
- userId
- artistId
- active
- selectedAt
- endedAt

### 3.5 artist_pages
- id
- artistId
- title
- description
- status
- createdAt

### 3.6 artist_contents
- id
- artistId
- contentType
- title
- body
- publishedAt
- createdAt

### 3.7 artist_posts
- id
- artistId
- authorType
- body
- createdAt
- updatedAt

### 3.8 post_comments
- id
- postId
- authorUserId
- body
- createdAt

### 3.9 post_reactions
- id
- postId
- userId
- reactionType
- createdAt

### 3.10 event_posts
- id
- artistId
- eventType
- title
- body
- startsAt
- endsAt
- createdAt

### 3.11 notifications
- id
- userId
- notificationType
- title
- body
- readAt
- createdAt

## 4) 확장 테이블

### 4.1 direct_messages
- id
- senderUserId
- receiverUserId
- body
- sentAt
- readAt

### 4.2 products
- id
- artistId
- productType
- name
- price
- status

### 4.3 orders
- id
- userId
- orderStatus
- totalAmount
- paidAt
- createdAt

### 4.4 order_items
- id
- orderId
- productId
- quantity
- unitPrice

## 5) 관계 초안
- users 1:N auth_accounts
- users 1:N user_artist_selections
- artists 1:N user_artist_selections
- artists 1:N artist_pages
- artists 1:N artist_contents
- artists 1:N artist_posts
- artist_posts 1:N post_comments
- artist_posts 1:N post_reactions
- artists 1:N event_posts
- users 1:N notifications
- users 1:N direct_messages
- users 1:N orders
- orders 1:N order_items

## 6) 주요 인덱스
- users(email) unique
- auth_accounts(provider, providerAccountId) unique
- user_artist_selections(userId, artistId) unique
- user_artist_selections(artistId, active)
- artist_contents(artistId, publishedAt)
- artist_posts(artistId, createdAt)
- post_comments(postId, createdAt)
- notifications(userId, readAt)
- orders(userId, createdAt)

## 7) 스냅샷 및 히스토리 정책
- 선택/해제 이력은 endedAt으로 보존한다.
- 메시지와 공지의 발송 시점은 publishedAt으로 고정한다.
- 읽음 상태는 수신자 기준으로 저장한다.
- 운영 통계용 집계 테이블은 후순위로 둔다.

## 8) ERD 작성 시 체크포인트
- 로그인과 소셜 계정이 분리되어 있는지 확인
- 아티스트 선택과 아티스트 페이지 진입이 연결되는지 확인
- 콘텐츠, 게시글, 공지, 댓글의 경계가 분리되는지 확인
- DM과 쇼핑몰이 MVP 스키마를 크게 흔들지 않는지 확인
