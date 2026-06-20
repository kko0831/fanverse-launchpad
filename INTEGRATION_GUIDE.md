# Fanverse 메시지 기능 - 리포지토리 레이어 통합 가이드

## 현재 상태 (✅ 완료)

### 생성된 파일
- **PrismaService**: `apps/api/src/prisma.service.ts`
  - PrismaClient 상속, NestJS lifecycle hooks (`onModuleInit`, `onModuleDestroy`)
  - 모든 모듈에서 DI로 주입 가능

- **EntitlementRepository**: `apps/api/src/modules/entitlement/entitlement.repository.ts`
  - `getActiveSubscription()`: 활성 구독 조회
  - `getSelectedArtists()`: 사용자 아티스트 선택 조회
  - `selectArtist()` / `unselectArtist()`: 선택 관리
  - `getEntitledUsers()`: 발송 시점 수신 대상 조회
  - `getSummary()`: 구독/슬롯 정보 통합

- **ChatWriteRepository**: `apps/api/src/modules/chat-write/chat-write.repository.ts`
  - `createMessage()`: 메시지 생성
  - `createMessageRecipients()`: 수신자 스냅샷 배치 생성
  - `getMessageById()`, `getMessageRecipientCount()`

- **ChatReadRepository**: `apps/api/src/modules/chat-read/chat-read.repository.ts`
  - `getInbox()`: 팬 인박스 조회 (커서 기반 페이징)
  - `markAsRead()`: 읽음 처리
  - `getMessageDetail()`, `getUnreadCount()`

### 모듈 통합
- **EntitlementModule**: PrismaService + EntitlementRepository 주입
- **ChatWriteModule**: PrismaService + ChatWriteRepository + EntitlementModule 임포트
- **ChatReadModule**: PrismaService + ChatReadRepository 주입
- **AppModule**: 모든 모듈 등록 완료

### 스키마 & 마이그레이션
- **Prisma Schema** (`apps/api/prisma/schema.prisma`)
  - ✅ `ArtistSelection` 모델 추가 (userId FK, artistId FK, active, selectedAt, endedAt)
  - ✅ `MessageRecipient` 모델 추가 (messageId FK, userId FK, deliveredAt, readAt)
  - ✅ User, Artist, ArtistMessage에 양방향 관계 필드 추가

- **마이그레이션 파일** (`apps/api/prisma/migrations/20260621012552_add_entitlement_and_messages/`)
  - ✅ migration.sql 생성 완료 (CREATE TABLE, INDEX, FOREIGN KEY)
  - 🔄 **아직 실행되지 않음** (데이터베이스 연결 필요)

### TypeScript 검증
- ✅ `pnpm typecheck` 통과
- ✅ Prisma 클라이언트 타입 생성됨 (`pnpm prisma generate`)

---

## 다음 단계 (⚠️ 필수)

### 1단계: PostgreSQL 데이터베이스 설정
```bash
# 옵션 A: Docker로 로컬 실행
docker run --name fanverse-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=fanverse_dev \
  -p 5432:5432 \
  -d postgres:15

# 또는 옵션 B: 클라우드 데이터베이스
# Heroku Postgres, AWS RDS, Prisma Cloud 등 사용
# DATABASE_URL을 .env에 설정
```

### 2단계: 마이그레이션 실행
```bash
cd apps/api

# 마이그레이션 적용
pnpm prisma migrate deploy
# 또는 개발 환경
pnpm prisma migrate dev

# 결과 확인
pnpm prisma studio  # GUI로 데이터베이스 스캔
```

### 3단계: 더미 데이터 생성 (선택사항)
```bash
# apps/api/prisma/seed.ts 작성 후
pnpm prisma db seed
```

예시:
```typescript
// apps/api/prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 테스트 팬덤 생성
  const fandom = await prisma.fandom.create({
    data: {
      name: 'Test Fandom',
      locale: 'ko-KR',
      status: 'active',
    },
  });

  // 테스트 사용자 생성
  const user = await prisma.user.create({
    data: {
      email: 'fan@example.com',
      nickname: 'testfan',
      countryCode: 'KR',
      role: 'FAN',
    },
  });

  // 테스트 아티스트 생성
  const artist = await prisma.artist.create({
    data: {
      fandomId: fandom.id,
      displayName: 'Test Artist',
    },
  });

  // 테스트 멤버십 생성
  const plan = await prisma.membershipPlan.create({
    data: {
      fandomId: fandom.id,
      name: 'Standard',
      priceKRW: 9900,
      billingCycle: 'monthly',
    },
  });

  // 테스트 구독 생성
  await prisma.subscription.create({
    data: {
      userId: user.id,
      membershipPlanId: plan.id,
      status: 'ACTIVE',
    },
  });

  console.log('✅ Seed data created');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
```

### 4단계: API 서버 시작 & 테스트
```bash
cd apps/api
pnpm dev

# 예시 요청
# 1. 구독 요약 조회
curl http://localhost:3001/entitlement/summary?userId={userId}

# 2. 아티스트 선택
curl -X POST http://localhost:3001/entitlement/select-artist \
  -H 'Content-Type: application/json' \
  -d '{"userId":"...", "artistId":"..."}'

# 3. 메시지 생성
curl -X POST http://localhost:3001/chat-write/messages \
  -H 'Content-Type: application/json' \
  -d '{
    "fandomId":"...",
    "artistId":"...",
    "body":"Hello fans!"
  }'

# 4. 메시지 발송
curl -X POST http://localhost:3001/chat-write/messages/publish \
  -H 'Content-Type: application/json' \
  -d '{"messageId":"...", "artistId":"..."}'

# 5. 인박스 조회
curl http://localhost:3001/chat-read/inbox?userId={userId}
```

---

## 아키텍처 다이어그램

```
┌─────────────────────────────────────────────────────────┐
│                    API 요청 (HTTP)                      │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   ┌────▼────┐  ┌─────▼────┐  ┌─────▼────┐
   │Entitle  │  │ChatWrite │  │ChatRead  │
   │Controller│  │Controller │  │Controller│
   └────┬────┘  └─────┬────┘  └─────┬────┘
        │              │              │
   ┌────▼────┐  ┌─────▼────┐  ┌─────▼────┐
   │Entitle  │  │ChatWrite │  │ChatRead  │
   │Service  │  │Service   │  │Service   │
   └────┬────┘  └─────┬────┘  └─────┬────┘
        │              │              │
   ┌────▼──────┐  ┌───▼──────────┐  │
   │Entitle    │  │ChatWrite     │  │
   │Repository │  │Repository    │  │
   └────┬──────┘  └───┬──────────┘  │
        │              │              │
        └──────┬───────┴──────┬───────┘
               │              │
          ┌────▼──────────────▼────┐
          │   PrismaService        │
          │  (PrismaClient)        │
          └────┬───────────────────┘
               │
        ┌──────▼──────┐
        │  PostgreSQL │
        │  Database   │
        └─────────────┘
```

---

## 모듈 간 의존성

```
EntitlementModule (독립)
└─ PrismaService
└─ EntitlementRepository

ChatWriteModule
└─ PrismaService
└─ ChatWriteRepository
└─ EntitlementModule (임포트)
   └─ EntitlementService 주입 받음

ChatReadModule (독립)
└─ PrismaService
└─ ChatReadRepository
```

---

## 테스트 스크립트 (예시)

파일: `apps/api/test-integration.ts`
```typescript
// 간단한 통합 테스트 예시
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { EntitlementService } from './modules/entitlement/entitlement.service';

async function test() {
  const app = await NestFactory.create(AppModule);
  const entitlementService = app.get(EntitlementService);

  // 테스트 사용자가 있다고 가정
  const userId = 'test-user-id';

  // 1. 구독 요약 조회
  const summary = await entitlementService.getSummary(userId);
  console.log('✅ Summary:', summary);

  // 2. 아티스트 선택 (존재하는 artistId 필요)
  const selected = await entitlementService.selectArtist(userId, 'artist-id');
  console.log('✅ Selected:', selected);

  await app.close();
}

test().catch(console.error);
```

---

## 문제 해결

### "Can't reach database server"
→ PostgreSQL이 실행 중이고 DATABASE_URL이 올바른지 확인하세요.
→ `apps/api/.env` 파일 확인

### "Property 'artistSelection' does not exist"
→ 마이그레이션이 아직 실행되지 않은 것입니다.
→ `pnpm prisma migrate deploy` 실행

### "Type errors in repository"
→ Prisma 클라이언트 타입 재생성: `pnpm prisma generate`

---

## 체크리스트

- [ ] PostgreSQL 데이터베이스 실행 확인
- [ ] `.env` 파일에 DATABASE_URL 설정
- [ ] `pnpm prisma migrate deploy` 실행
- [ ] `pnpm dev` (API 서버 시작)
- [ ] `curl` 또는 Postman으로 엔드포인트 테스트
- [ ] `pnpm test` (단위 테스트 작성 권장)
- [ ] UI(web/mobile)에서 API 호출 확인

---

**작성일**: 2025-06-21  
**상태**: 리포지토리 레이어 구현 완료, 데이터베이스 마이그레이션 대기 중
