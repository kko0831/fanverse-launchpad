# 17. 실제 구현용 DB / Prisma 설계서

## 1) 목적
- 이 문서는 실제 Prisma 스키마와 PostgreSQL 마이그레이션으로 옮길 수 있도록 DB 구조를 정리합니다.
- MVP 테이블, 확장 테이블, 인덱스, 관계, 마이그레이션 순서를 함께 정의합니다.

## 2) 설계 원칙
- 인증 데이터는 account 단위로 분리한다.
- 아티스트 선택은 user와 artist 사이의 별도 관계 테이블로 관리한다.
- 콘텐츠와 게시글, 이벤트와 공지는 분리한다.
- 발행, 읽음, 신청 상태는 스냅샷과 이력 기반으로 관리한다.
- DM과 커머스는 별도 도메인으로 확장한다.

## 3) MVP 핵심 테이블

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
- accessTokenHash
- refreshTokenHash
- createdAt

### 3.3 artists
- id
- fandomId
- displayName
- profileImageUrl
- status
- createdAt
- updatedAt

### 3.4 artist_pages
- id
- artistId
- title
- description
- status
- createdAt

### 3.5 user_artist_selections
- id
- userId
- artistId
- active
- selectedAt
- endedAt

### 3.6 artist_contents
- id
- artistId
- contentType
- title
- body
- mediaUrls
- publishedAt
- createdAt

### 3.7 artist_posts
- id
- artistId
- authorType
- authorUserId
- body
- likeCount
- commentCount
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
- publishedAt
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
- createdAt
- updatedAt

### 4.3 orders
- id
- userId
- orderStatus
- totalAmount
- paidAt
- createdAt
- updatedAt

### 4.4 order_items
- id
- orderId
- productId
- quantity
- unitPrice

### 4.5 direct_message_threads
- id
- participantAUserId
- participantBUserId
- createdAt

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
- post_reactions(postId, userId) unique
- notifications(userId, readAt)
- orders(userId, createdAt)

## 7) 마이그레이션 순서
1. users, auth_accounts, artists
2. artist_pages, user_artist_selections
3. artist_contents, artist_posts, post_comments, post_reactions
4. event_posts, notifications
5. direct_messages, products, orders, order_items

## 8) Prisma 구현 체크포인트
- 관계 필드는 양방향으로 정의한다.
- 조회가 많은 테이블은 복합 인덱스를 미리 둔다.
- 스냅샷과 이력 필드는 삭제보다 종료 시각으로 관리한다.
- 확장 도메인은 현재 스키마를 깨지 않도록 별도 모델로 둔다.

## 9) 검증 포인트
- 로그인 후 첫 진입 경로를 user_artist_selections로 제어할 수 있는지 확인
- 콘텐츠와 게시글이 분리되어 있는지 확인
- 이벤트 공지와 일반 콘텐츠의 조회 경로가 분리되는지 확인
- DM과 쇼핑몰이 후속 마이그레이션으로 자연스럽게 붙는지 확인
