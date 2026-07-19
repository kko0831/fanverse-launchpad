# 16. 실제 구현용 API 설계서

## 1) 목적
- 이 문서는 로그인, 아티스트 허브, 콘텐츠, 공지, 댓글, 알림을 실제 구현할 수 있도록 API 계약을 정의합니다.
- MVP 범위와 향후 확장 범위를 구분해 백엔드 작업 우선순위를 정하는 기준으로 사용합니다.

## 2) 설계 원칙
- 인증과 권한 판단은 서버에서 일관되게 처리한다.
- 아티스트 허브는 선택된 아티스트 기준으로 진입한다.
- 목록은 커서 기반 페이징을 우선한다.
- 발행/읽음/선택 상태는 스냅샷과 이력 저장을 기본으로 한다.
- DM과 커머스는 별도 도메인으로 확장 가능하게 둔다.

## 3) 모듈별 API 경계

### 3.1 Auth
- 이메일 로그인
- 소셜 로그인
- 회원가입
- 로그아웃
- 세션 갱신
- 프로필 조회

### 3.2 Artist Hub
- 아티스트 목록 조회
- 아티스트 선택
- 선택 해제
- 선택된 아티스트 페이지 진입
- 아티스트 요약 조회

### 3.3 Content
- 공식 콘텐츠 목록
- 공식 콘텐츠 상세
- 아티스트 게시글 목록
- 게시글 상세
- 댓글 목록
- 댓글 작성

### 3.4 Event
- 공방/참여 이벤트 공지 목록
- 이벤트 상세
- 참여 신청
- 참여 상태 조회

### 3.5 Notification
- 알림 목록
- 알림 읽음 처리
- 안읽음 카운트

## 4) MVP 엔드포인트 초안

### 4.1 인증
- `POST /auth/email/login`
- `POST /auth/social/login`
- `POST /auth/signup`
- `POST /auth/logout`
- `POST /auth/refresh`
- `GET /auth/me`

### 4.2 아티스트 허브
- `GET /artists`
- `GET /artists/:artistId`
- `GET /artists/:artistId/page`
- `POST /artists/:artistId/select`
- `DELETE /artists/:artistId/select`
- `GET /artists/:artistId/summary`

### 4.3 콘텐츠
- `GET /artists/:artistId/contents`
- `GET /artists/:artistId/contents/:contentId`
- `GET /artists/:artistId/posts`
- `POST /artists/:artistId/posts`
- `GET /artists/:artistId/posts/:postId`
- `POST /artists/:artistId/posts/:postId/comments`
- `GET /artists/:artistId/posts/:postId/comments`

### 4.4 이벤트
- `GET /artists/:artistId/events`
- `GET /artists/:artistId/events/:eventId`
- `POST /artists/:artistId/events/:eventId/apply`
- `GET /artists/:artistId/events/:eventId/status`

### 4.5 알림
- `GET /notifications`
- `POST /notifications/:notificationId/read`
- `GET /notifications/unread-count`

## 5) 요청/응답 규격

### 5.1 공통 응답
```json
{
  "ok": true,
  "data": {}
}
```

### 5.2 공통 오류
```json
{
  "ok": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "수신 권한이 없습니다"
  }
}
```

### 5.3 페이지네이션
```json
{
  "items": [],
  "nextCursor": null
}
```

## 6) DTO 초안

### 6.1 Auth DTO
- EmailLoginDto
- SocialLoginDto
- SignupDto
- RefreshTokenDto

### 6.2 Artist DTO
- SelectArtistDto
- UnselectArtistDto
- ArtistSummaryDto
- ArtistPageDto

### 6.3 Content DTO
- CreatePostDto
- CreateCommentDto
- ListContentQueryDto
- ListPostQueryDto

### 6.4 Event DTO
- CreateEventDto
- ApplyEventDto
- ListEventQueryDto

### 6.5 Notification DTO
- ListNotificationQueryDto
- MarkNotificationReadDto

## 7) 인증/권한 규칙
- 로그인 전에는 공개 랜딩과 로그인 API만 허용
- 로그인 후에는 프로필과 아티스트 선택을 완료해야 허브 접근 가능
- 아티스트 게시글 작성은 아티스트 또는 운영자만 허용
- 공지/이벤트 작성은 운영자 권한으로 제한

## 8) 백엔드 구현 순서
1. Auth
2. Artist Hub
3. Content
4. Event
5. Notification
6. DM 확장
7. Commerce 확장

## 9) 구현 체크포인트
- 엔드포인트마다 입력 검증이 있는지 확인
- 선택한 아티스트 기준으로 권한이 걸리는지 확인
- 목록 응답이 커서 기반인지 확인
- 알림과 읽음 상태가 일관되게 갱신되는지 확인
