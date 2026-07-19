# 18. NestJS 모듈 / 컨트롤러 / DTO 초안

## 1) 목적
- 이 문서는 실제 구현용 API 설계를 NestJS 모듈 단위로 쪼개서 정리합니다.
- 기존 entitlement/chat-write/chat-read 구현에 더해, 로그인 전 초기화면과 아티스트 허브를 받칠 수 있는 모듈 경계를 제안합니다.

## 2) 현재 구현과의 연결
- 기존 구현 모듈: entitlement, chat-write, chat-read
- 앞으로 추가할 모듈: auth, artist-hub, content, event, notification
- 확장 모듈: dm, commerce

## 3) 모듈별 책임

### 3.1 AuthModule
- 이메일 로그인
- 소셜 로그인
- 회원가입
- 토큰 갱신
- 세션 종료
- 프로필 조회

### 3.2 ArtistHubModule
- 아티스트 목록 조회
- 아티스트 선택 / 해제
- 아티스트 페이지 진입
- 아티스트 요약 조회

### 3.3 ContentModule
- 공식 콘텐츠 목록 / 상세
- 아티스트 게시글 목록 / 상세
- 댓글 목록 / 작성
- 좋아요 / 반응 처리

### 3.4 EventModule
- 공방 / 참여 이벤트 목록 / 상세
- 참여 신청
- 참여 상태 조회

### 3.5 NotificationModule
- 알림 목록
- 알림 읽음 처리
- 안읽음 카운트

### 3.6 DMModule (후속)
- 1:1 대화방
- 메시지 전송
- 읽음 처리

### 3.7 CommerceModule (후속)
- 상품 목록 / 상세
- 주문 생성
- 결제 완료 처리
- 배송 상태 조회

## 4) 파일 구조 초안

### 4.1 Auth
- `apps/api/src/modules/auth/auth.module.ts`
- `apps/api/src/modules/auth/auth.controller.ts`
- `apps/api/src/modules/auth/auth.service.ts`
- `apps/api/src/modules/auth/auth.repository.ts`
- `apps/api/src/modules/auth/dto/email-login.dto.ts`
- `apps/api/src/modules/auth/dto/social-login.dto.ts`
- `apps/api/src/modules/auth/dto/signup.dto.ts`
- `apps/api/src/modules/auth/dto/refresh-token.dto.ts`

### 4.2 Artist Hub
- `apps/api/src/modules/artist-hub/artist-hub.module.ts`
- `apps/api/src/modules/artist-hub/artist-hub.controller.ts`
- `apps/api/src/modules/artist-hub/artist-hub.service.ts`
- `apps/api/src/modules/artist-hub/dto/select-artist.dto.ts`
- `apps/api/src/modules/artist-hub/dto/unselect-artist.dto.ts`
- `apps/api/src/modules/artist-hub/dto/artist-summary.dto.ts`

### 4.3 Content
- `apps/api/src/modules/content/content.module.ts`
- `apps/api/src/modules/content/content.controller.ts`
- `apps/api/src/modules/content/content.service.ts`
- `apps/api/src/modules/content/dto/create-post.dto.ts`
- `apps/api/src/modules/content/dto/create-comment.dto.ts`
- `apps/api/src/modules/content/dto/list-content-query.dto.ts`
- `apps/api/src/modules/content/dto/list-post-query.dto.ts`

### 4.4 Event
- `apps/api/src/modules/event/event.module.ts`
- `apps/api/src/modules/event/event.controller.ts`
- `apps/api/src/modules/event/event.service.ts`
- `apps/api/src/modules/event/dto/create-event.dto.ts`
- `apps/api/src/modules/event/dto/apply-event.dto.ts`
- `apps/api/src/modules/event/dto/list-event-query.dto.ts`

### 4.5 Notification
- `apps/api/src/modules/notification/notification.module.ts`
- `apps/api/src/modules/notification/notification.controller.ts`
- `apps/api/src/modules/notification/notification.service.ts`
- `apps/api/src/modules/notification/dto/list-notification-query.dto.ts`
- `apps/api/src/modules/notification/dto/mark-notification-read.dto.ts`

## 5) 컨트롤러 엔드포인트 초안

### 5.1 AuthController
- `POST /auth/email/login`
- `POST /auth/social/login`
- `POST /auth/signup`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

### 5.2 ArtistHubController
- `GET /artists`
- `GET /artists/:artistId`
- `GET /artists/:artistId/page`
- `POST /artists/:artistId/select`
- `DELETE /artists/:artistId/select`
- `GET /artists/:artistId/summary`

### 5.3 ContentController
- `GET /artists/:artistId/contents`
- `GET /artists/:artistId/contents/:contentId`
- `GET /artists/:artistId/posts`
- `POST /artists/:artistId/posts`
- `GET /artists/:artistId/posts/:postId`
- `POST /artists/:artistId/posts/:postId/comments`
- `GET /artists/:artistId/posts/:postId/comments`

### 5.4 EventController
- `GET /artists/:artistId/events`
- `GET /artists/:artistId/events/:eventId`
- `POST /artists/:artistId/events/:eventId/apply`
- `GET /artists/:artistId/events/:eventId/status`

### 5.5 NotificationController
- `GET /notifications`
- `GET /notifications/unread-count`
- `POST /notifications/:notificationId/read`

## 6) DTO 규칙
- 입력값 검증은 `class-validator`로 처리
- 조회용 DTO는 응답 형태가 흔들리지 않도록 별도로 둔다
- 목록 DTO는 `cursor`, `limit`을 기본으로 둔다
- 생성 DTO는 최소 입력만 받고 나머지는 서버에서 채운다

## 7) 모듈 연결 순서
1. AuthModule
2. ArtistHubModule
3. ContentModule
4. EventModule
5. NotificationModule
6. 기존 entitlement/chat-write/chat-read와 연결
7. DM / Commerce 확장

## 8) 구현 체크포인트
- 로그인 전에 열 수 있는 경로와 로그인 후 경로가 분리되는지 확인
- 아티스트 선택이 허브 진입 조건으로 걸리는지 확인
- 콘텐츠와 공지가 한 허브 아래에서 읽히는지 확인
- 향후 DM과 커머스가 같은 앱 안에서 독립 모듈로 붙는지 확인
