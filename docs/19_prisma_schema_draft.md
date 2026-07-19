# 19. Prisma Schema 초안

## 1) 목적
- 이 문서는 실제 `schema.prisma`로 옮기기 쉬운 형태로 모델, 관계, 인덱스를 정리합니다.
- MVP용 데이터와 향후 확장 데이터를 분리해 설계합니다.

## 2) 모델 묶음

### 2.1 인증 / 사용자
- User
- AuthAccount
- Session
- UserProfile

### 2.2 아티스트 허브
- Artist
- ArtistPage
- UserArtistSelection

### 2.3 콘텐츠 / 커뮤니티
- ArtistContent
- ArtistPost
- PostComment
- PostReaction

### 2.4 이벤트 / 알림
- EventPost
- EventParticipant
- Notification

### 2.5 확장 도메인
- DirectMessage
- Product
- Order
- OrderItem

## 3) 핵심 모델 초안

### 3.1 User
- id: String
- email: String
- nickname: String
- role: UserRole
- createdAt: DateTime
- updatedAt: DateTime
- 관계: authAccounts, profiles, artistSelections, posts, comments, reactions, notifications, orders

### 3.2 AuthAccount
- id: String
- userId: String
- provider: String
- providerAccountId: String
- accessTokenHash: String?
- refreshTokenHash: String?
- createdAt: DateTime
- 관계: user
- unique: provider + providerAccountId

### 3.3 Artist
- id: String
- fandomId: String
- displayName: String
- profileImageUrl: String?
- status: String
- createdAt: DateTime
- updatedAt: DateTime
- 관계: fandom, pages, contents, posts, eventPosts, selections

### 3.4 ArtistPage
- id: String
- artistId: String
- title: String
- description: String
- status: String
- createdAt: DateTime
- 관계: artist

### 3.5 UserArtistSelection
- id: String
- userId: String
- artistId: String
- active: Boolean
- selectedAt: DateTime
- endedAt: DateTime?
- 관계: user, artist
- unique: userId + artistId

### 3.6 ArtistContent
- id: String
- artistId: String
- contentType: String
- title: String
- body: String
- mediaUrls: String[]
- publishedAt: DateTime
- createdAt: DateTime
- 관계: artist

### 3.7 ArtistPost
- id: String
- artistId: String
- authorType: String
- authorUserId: String?
- body: String
- likeCount: Int
- commentCount: Int
- createdAt: DateTime
- updatedAt: DateTime
- 관계: artist, authorUser, comments, reactions

### 3.8 PostComment
- id: String
- postId: String
- authorUserId: String
- body: String
- createdAt: DateTime
- 관계: post, authorUser

### 3.9 PostReaction
- id: String
- postId: String
- userId: String
- reactionType: String
- createdAt: DateTime
- 관계: post, user
- unique: postId + userId

### 3.10 EventPost
- id: String
- artistId: String
- eventType: String
- title: String
- body: String
- startsAt: DateTime?
- endsAt: DateTime?
- publishedAt: DateTime
- createdAt: DateTime
- 관계: artist

### 3.11 Notification
- id: String
- userId: String
- notificationType: String
- title: String
- body: String
- readAt: DateTime?
- createdAt: DateTime
- 관계: user

## 4) 확장 모델 초안

### 4.1 DirectMessage
- id: String
- senderUserId: String
- receiverUserId: String
- body: String
- sentAt: DateTime
- readAt: DateTime?
- 관계: senderUser, receiverUser

### 4.2 Product
- id: String
- artistId: String?
- productType: String
- name: String
- price: Int
- status: String
- createdAt: DateTime
- updatedAt: DateTime

### 4.3 Order
- id: String
- userId: String
- orderStatus: String
- totalAmount: Int
- paidAt: DateTime?
- createdAt: DateTime
- updatedAt: DateTime

### 4.4 OrderItem
- id: String
- orderId: String
- productId: String
- quantity: Int
- unitPrice: Int
- 관계: order, product

## 5) 인덱스 초안
- User(email) unique
- AuthAccount(provider, providerAccountId) unique
- UserArtistSelection(userId, artistId) unique
- UserArtistSelection(artistId, active)
- ArtistContent(artistId, publishedAt)
- ArtistPost(artistId, createdAt)
- PostComment(postId, createdAt)
- PostReaction(postId, userId) unique
- Notification(userId, readAt)
- Order(userId, createdAt)

## 6) 관계 원칙
- 사용자와 소셜 계정은 분리한다.
- 아티스트 선택은 단순 플래그가 아니라 관계 테이블로 관리한다.
- 게시글, 댓글, 반응은 각자 독립 테이블로 분리한다.
- 읽음과 발송 상태는 삭제가 아니라 시간값으로 남긴다.
- DM과 커머스는 후속 마이그레이션으로 안전하게 붙인다.

## 7) Prisma 구현 체크포인트
- 모든 FK는 양방향 relation field를 갖는다.
- `@unique`와 `@@unique`를 구분해서 사용한다.
- 조회 많은 컬럼에는 `@@index`를 선반영한다.
- 확장 도메인은 MVP 스키마를 깨지 않도록 별도 모델로 둔다.

## 8) 다음 단계
- 이 초안을 실제 `apps/api/prisma/schema.prisma`에 반영
- 마이그레이션 파일 생성
- Prisma Client 생성
- Repository 메서드와 DTO 타입을 일치
