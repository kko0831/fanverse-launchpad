# 12. 외주 연습용 기획서 - DB 문서

## 1) 목적
- 이 문서는 데이터 모델, 관계, 인덱스, 마이그레이션을 정리하는 DB 전용 문서입니다.
- 서버 로직보다 저장 구조와 조회 성능을 중심으로 작성합니다.

## 2) DB 설계 원칙
- 정규화 우선
- 발송 결과는 스냅샷 형태로 보관
- 상태 변화는 이력 추적 가능하게 설계
- 조회가 많은 컬럼은 인덱스 추가

## 3) 핵심 테이블
### 3.1 users
- id
- email
- nickname
- role
- createdAt
- updatedAt

### 3.2 subscriptions
- id
- userId
- membershipPlanId
- status
- startedAt
- endedAt

### 3.3 artist_selections
- id
- userId
- artistId
- active
- selectedAt
- endedAt

### 3.4 artist_messages
- id
- fandomId
- artistId
- title
- body
- sentAt

### 3.5 message_recipients
- id
- messageId
- userId
- deliveredAt
- readAt

## 4) 관계
- users 1:N subscriptions
- users 1:N artist_selections
- artists 1:N artist_selections
- artist_messages 1:N message_recipients
- users 1:N message_recipients
- fandoms 1:N artists
- fandoms 1:N artist_messages

## 5) 인덱스
- subscriptions(userId, status)
- artist_selections(userId, active)
- artist_selections(artistId, active)
- message_recipients(messageId, userId) unique
- message_recipients(userId, readAt)
- artist_messages(artistId)

## 6) 스냅샷 정책
- 메시지 발송 시점의 수신자는 message_recipients에 고정 저장
- 이후 구독 상태가 바뀌어도 기존 발송 대상은 유지
- 읽음 상태는 recipient row 단위로 갱신

## 7) 마이그레이션 순서
- 1차: 기본 사용자/팬덤/아티스트/구독 테이블
- 2차: 아티스트 선택 테이블 추가
- 3차: 메시지와 수신자 스냅샷 테이블 추가
- 4차: 운영 통계용 인덱스 추가

## 8) 조회 쿼리 예시
### 8.1 활성 구독 조회
- 조건: userId, status = ACTIVE, endedAt IS NULL

### 8.2 선택된 아티스트 조회
- 조건: userId, active = true

### 8.3 인박스 조회
- 조건: userId
- 정렬: deliveredAt desc
- 페이징: cursor 기반

### 8.4 읽음 처리
- 조건: messageId + userId
- 업데이트: readAt = now()

## 9) DB 산출물
- Prisma schema
- migration SQL
- seed data
- ERD
- 운영 쿼리 목록

## 10) DB 체크리스트
- [ ] 테이블 목록이 확정됨
- [ ] FK 관계가 정리됨
- [ ] 유니크 키와 인덱스가 정리됨
- [ ] 스냅샷 정책이 정해짐
- [ ] 마이그레이션 순서가 정리됨
