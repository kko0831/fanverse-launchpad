# 09. 외주 연습용 기획서 예시 - 팬 구독 메시지 서비스

이 문서는 [08. 외주 연습용 가짜 클라이언트 / 서버 / DB 기획서 템플릿](08_outsourcing_practice_template.md)을 실제 사례처럼 채운 예시입니다.
외주 미팅용 초안, 견적 요청, 내부 검토용 샘플로 바로 활용할 수 있습니다.

## 1) 프로젝트 개요

### 1.1 프로젝트명
- 프로젝트명: StarBubble Fan Message System
- 서비스 한 줄 소개: 월 구독을 한 팬이 원하는 아티스트를 선택하고, 해당 아티스트의 메시지를 수신하는 서비스
- 제작 목적: MVP 출시 및 유료 구독 전환 실험

### 1.2 배경
- 현재 상황: 팬은 여러 채널에 흩어진 공지와 메시지를 확인해야 하고, 운영자는 발송 대상 관리가 어렵다.
- 해결하려는 문제: 구독 상태와 아티스트 선택 여부를 기준으로 메시지 수신 대상을 정확히 통제한다.
- 기대 효과: 결제 전환율 개선, 메시지 열람률 향상, 운영 수동 작업 감소

### 1.3 핵심 목표
- 목표 1: 월 구독 결제 후 아티스트 선택 슬롯 제공
- 목표 2: 발송 시점의 수신자 스냅샷을 고정해 중복/누락 없이 전달
- 목표 3: 팬 인박스와 읽음 상태를 관리 가능한 구조로 구현

### 1.4 범위
- 포함: 팬 웹, 관리자 웹, API 서버, PostgreSQL DB
- 제외: 실시간 채팅, 이미지 편집, 복잡한 추천 알고리즘
- 우선순위: MVP

## 2) 클라이언트 기획

### 2.1 사용자 유형
- 일반 사용자: 팬
- 운영자: 관리자, CS 담당자
- 기타: 아티스트(메시지 발송 주체)

### 2.2 주요 화면
#### 팬 웹/앱
- 로그인 / 회원가입
- 멤버십 상태 확인
- 아티스트 선택 화면
- 메시지 인박스
- 메시지 상세
- 마이 페이지

#### 관리자 화면
- 팬 구독 현황
- 아티스트 메시지 작성
- 발송 대상 확인
- 발송 이력 확인
- 읽음률 / 도달률 대시보드

### 2.3 화면별 요구사항
#### 화면명: 메시지 인박스
- 목적: 구독자가 받은 메시지를 최신순으로 확인한다.
- 진입 경로: 홈, 알림, 마이 페이지
- 주요 행동: 목록 조회, 상세 열람, 읽음 처리
- 예외 처리: 수신 권한 없음, 메시지 없음, 로딩 실패
- 완료 조건: 최신 메시지와 읽음 여부가 정상 표시됨

### 2.4 UI/UX 원칙
- 모바일 우선 여부: 예
- 반응형 범위: 모바일 / 태블릿 / PC
- 디자인 톤: 감성적이지만 과하지 않은 팬덤 서비스 스타일
- 접근성: 대비 확보, 버튼 크기 최소 기준 준수, 스크린리더 고려

### 2.5 클라이언트 산출물
- 화면 설계서
- 와이어프레임
- 인터랙션 정의
- 상태 관리 구조

## 3) 서버 기획

### 3.1 서버 역할
- 인증 및 세션/토큰 관리
- 구독 상태 및 아티스트 선택 검증
- 메시지 발송 대상 스냅샷 생성
- 인박스 및 읽음 상태 조회
- 관리자 발송/운영 API 제공

### 3.2 핵심 도메인
- 사용자 계정
- 멤버십 구독
- 아티스트 선택
- 아티스트 메시지
- 수신자 스냅샷

### 3.3 API 목록
#### 사용자 API
- `GET /entitlement/summary`
- `POST /entitlement/select-artist`
- `DELETE /entitlement/select-artist`
- `GET /chat-read/inbox`
- `PATCH /chat-read/messages/read`
- `GET /chat-read/unread-count`

#### 운영자 API
- `POST /chat-write/messages`
- `POST /chat-write/messages/publish`
- `GET /admin/messages/:id/recipients`
- `GET /admin/subscriptions`

### 3.4 서버 정책
- 인증 방식: JWT
- 권한 규칙: 팬 / 관리자 / 아티스트 역할 분리
- 페이징 방식: cursor
- 정렬 기준: createdAt desc 또는 deliveredAt desc
- 재시도/멱등성: 발송 API는 중복 호출 방지 키 적용

### 3.5 에러 정책
- 400: 잘못된 아티스트 ID 또는 메시지 ID
- 401: 로그인되지 않음
- 403: 수신 권한 없음
- 404: 메시지 또는 구독 정보 없음
- 409: 이미 선택한 아티스트 재선택
- 500: 발송 처리 실패

### 3.6 서버 산출물
- NestJS 모듈 구조
- DTO 정의
- 서비스 로직
- 리포지토리 계층
- 통합 테스트 케이스

## 4) DB 기획

### 4.1 데이터 저장 원칙
- 구독 상태와 선택 상태는 분리 저장
- 발송 시점 수신자는 immutable snapshot으로 저장
- 읽음 상태는 수신자 단위로 관리
- 목록 조회는 인덱스 기반 커서 페이징 사용

### 4.2 핵심 테이블
#### users
- id
- email
- nickname
- role
- createdAt
- updatedAt

#### subscriptions
- id
- userId
- membershipPlanId
- status
- startedAt
- endedAt

#### artist_selections
- id
- userId
- artistId
- active
- selectedAt
- endedAt

#### artist_messages
- id
- fandomId
- artistId
- title
- body
- sentAt

#### message_recipients
- id
- messageId
- userId
- deliveredAt
- readAt

### 4.3 관계 설계
- users 1:N subscriptions
- users 1:N artist_selections
- artists 1:N artist_selections
- artist_messages 1:N message_recipients
- users 1:N message_recipients

### 4.4 인덱스 계획
- subscriptions(userId, status)
- artist_selections(userId, active)
- artist_selections(artistId, active)
- message_recipients(messageId, userId) unique
- message_recipients(userId, readAt)

### 4.5 마이그레이션 계획
- 1차: MVP 도메인 기본 테이블
- 2차: 선택/수신자 스냅샷 테이블 추가
- 3차: 운영용 통계 인덱스 보강

### 4.6 DB 산출물
- Prisma schema
- migration SQL
- seed 데이터
- 운영 조회 쿼리 목록

## 5) 기능 분해 예시

### 예시 A: 구독형 메시지 서비스
- 클라이언트: 구독 상태 확인, 아티스트 선택, 메시지 인박스 조회
- 서버: 구독 상태 검증, 발송 대상 스냅샷 생성, 읽음 처리
- DB: Subscription, ArtistSelection, ArtistMessage, MessageRecipient

## 6) 일정안

### 6.1 1차 일정
- Day 1: 요구사항 정리
- Day 2: 화면 설계
- Day 3: API/DB 설계
- Day 4: 개발 착수용 스펙 확정

### 6.2 마일스톤
- M1: 화면 기획 확정
- M2: API 문서 확정
- M3: DB 설계 확정
- M4: 개발 의뢰 가능 상태

## 7) 리스크 및 확인사항

### 7.1 리스크
- 메시지 발송 정책이 복잡해질 수 있음
- 관리자 기능 범위가 늘어날 수 있음
- 구독/결제 연동의 외부 의존성이 큼

### 7.2 확인 필요 사항
- 아티스트 선택 슬롯 수
- 메시지 보관 기간
- 읽음 상태 집계 기준
- 관리자 권한 범위

## 8) 외주 전달용 최종 체크리스트
- [ ] 프로젝트 목적이 명확함
- [ ] 화면 목록이 확정됨
- [ ] API 범위가 확정됨
- [ ] DB 테이블과 관계가 정리됨
- [ ] 우선순위와 제외 범위가 명확함
- [ ] 일정과 산출물이 합의됨

## 9) 메모
- 클라이언트 요청 메모: 팬은 월 구독 후 아티스트를 선택해서 메시지를 받는다.
- 서버 요청 메모: 발송 시점에 수신자 스냅샷을 고정해야 한다.
- DB 요청 메모: 읽음 상태와 수신자 이력을 분리 저장한다.
- 후속 질문: 결제 실패 시 수신 권한을 즉시 막을지 확인 필요
