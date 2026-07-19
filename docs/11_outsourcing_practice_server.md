# 11. 외주 연습용 기획서 - 서버 문서

## 1) 목적
- 이 문서는 API, 인증, 비즈니스 로직, 에러 처리, 운영 정책을 정리하는 서버 전용 문서입니다.
- 클라이언트 화면보다는 데이터 흐름과 처리 규칙에 집중합니다.

## 2) 서버 역할
- 로그인 사용자 식별
- 구독 상태 검증
- 아티스트 선택 저장
- 발송 대상 스냅샷 생성
- 메시지 수신 및 읽음 상태 관리
- 관리자용 발송/조회 API 제공

## 3) 도메인 모듈
### 3.1 Entitlement
- 활성 구독 조회
- 아티스트 선택/해제
- 메시지 수신 가능 여부 판단
- 발송 시점 수신 대상 계산

### 3.2 Chat Write
- 메시지 작성
- 발송 대상 고정
- 수신자 레코드 생성
- 발송 이력 저장

### 3.3 Chat Read
- 인박스 조회
- 메시지 상세 조회
- 읽음 처리
- 안읽음 카운트 조회

## 4) API 설계
### 4.1 사용자 API
- `GET /entitlement/summary`
- `POST /entitlement/select-artist`
- `DELETE /entitlement/select-artist`
- `GET /chat-read/inbox`
- `GET /chat-read/unread-count`
- `PATCH /chat-read/messages/read`

### 4.2 관리자 API
- `POST /chat-write/messages`
- `POST /chat-write/messages/publish`
- `GET /admin/messages/:id/recipients`
- `GET /admin/messages/:id/stats`

## 5) 서버 정책
### 5.1 인증
- JWT 기반 인증
- 관리자 전용 API는 역할 검사 필요
- 발송 API는 아티스트 또는 관리자만 허용

### 5.2 페이징
- 인박스와 발송 이력은 cursor pagination 사용
- 정렬 기준은 최신순 우선

### 5.3 멱등성
- 메시지 발송은 중복 호출 방지 키를 사용
- 선택/해제는 동일 상태 반복 요청을 허용하거나 무해하게 처리

### 5.4 에러 코드
- 400: 잘못된 요청
- 401: 인증 실패
- 403: 권한 없음
- 404: 리소스 없음
- 409: 상태 충돌
- 500: 서버 오류

## 6) 트랜잭션 규칙
- 메시지 작성과 수신자 스냅샷 생성은 별도 또는 단일 트랜잭션으로 관리
- 발송 중 실패 시 부분 저장을 방지
- 읽음 처리는 단일 행 업데이트로 처리

## 7) 응답 포맷 예시
### 7.1 성공
```json
{
  "ok": true,
  "data": {}
}
```

### 7.2 실패
```json
{
  "ok": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "수신 권한이 없습니다"
  }
}
```

## 8) 서버 산출물
- NestJS 모듈 구조
- DTO
- 서비스
- 리포지토리
- 테스트
- 운영 로그

## 9) 서버 체크리스트
- [ ] 인증 방식이 정해짐
- [ ] 역할별 권한이 정리됨
- [ ] API 목록이 확정됨
- [ ] 에러 코드가 정리됨
- [ ] 트랜잭션 범위가 정리됨
