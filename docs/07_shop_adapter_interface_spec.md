# 07. 샵 연동 인터페이스 명세서 (Adapter + API 이벤트 스키마)

## 1) 목표
- 샵 provider(위버스샵/비스테이지샵/팬즈샵/베리즈샵 등)를 어댑터로 분리
- Fanverse 내부는 공통 스키마만 인지
- 이벤트 기반으로 상품/주문 동기화

## 2) 어댑터 구조

### 2.1 인터페이스
```ts
export interface ShopAdapter {
  provider: "weverse-shop" | "bstage-shop" | "fanz-shop" | "berries-shop" | string;

  fetchProducts(input: FetchProductsInput): Promise<ShopProduct[]>;
  createCheckoutLink(input: CreateCheckoutLinkInput): Promise<CheckoutLinkResult>;
  verifyWebhookSignature(input: VerifyWebhookInput): Promise<boolean>;
  mapWebhookToDomainEvents(input: MapWebhookInput): Promise<ShopDomainEvent[]>;
}
```

### 2.2 공통 DTO
```ts
export interface ShopProduct {
  provider: string;
  providerProductId: string;
  fandomId: string;
  title: string;
  description?: string;
  price: {
    amount: number;
    currency: "KRW" | "USD" | "JPY" | string;
  };
  inventory?: number;
  imageUrl?: string;
  updatedAt: string;
}

export interface ShopDomainEvent {
  id: string;
  type: "product.updated" | "order.created" | "order.updated";
  occurredAt: string;
  provider: string;
  payload: Record<string, unknown>;
}
```

## 3) API 엔드포인트 (Fanverse API)
1. GET /api/commerce/products?fandomId={id}&provider={provider}
- 설명: provider 상품 목록 조회 (어댑터 호출)

2. POST /api/commerce/checkout-link
- 설명: provider 결제 URL 생성 후 web/mobile로 전달

3. POST /api/commerce/webhooks/{provider}
- 설명: provider 웹훅 수신 -> 서명검증 -> 공통 도메인 이벤트 변환

## 4) 이벤트 스키마

### 4.1 product.updated
```json
{
  "id": "evt_01J...",
  "type": "product.updated",
  "occurredAt": "2026-06-07T09:00:00Z",
  "provider": "weverse-shop",
  "payload": {
    "providerProductId": "p_1001",
    "fandomId": "fan_01",
    "title": "Official Light Stick",
    "price": {
      "amount": 52000,
      "currency": "KRW"
    },
    "inventory": 130
  }
}
```

### 4.2 order.created
```json
{
  "id": "evt_01J...",
  "type": "order.created",
  "occurredAt": "2026-06-07T09:05:00Z",
  "provider": "bstage-shop",
  "payload": {
    "providerOrderId": "o_9001",
    "fandomId": "fan_01",
    "userExternalId": "usr_ext_77",
    "total": {
      "amount": 52000,
      "currency": "KRW"
    },
    "items": [
      {
        "providerProductId": "p_1001",
        "quantity": 1,
        "unitPrice": {
          "amount": 52000,
          "currency": "KRW"
        }
      }
    ]
  }
}
```

### 4.3 order.updated
```json
{
  "id": "evt_01J...",
  "type": "order.updated",
  "occurredAt": "2026-06-07T09:10:00Z",
  "provider": "fanz-shop",
  "payload": {
    "providerOrderId": "o_9001",
    "status": "paid",
    "fulfillmentStatus": "preparing",
    "trackingNumber": null
  }
}
```

## 5) 멱등성/재처리 규칙
- id 기준 중복 이벤트 무시
- 최대 3회 재시도(지수 백오프)
- DLQ(Dead Letter Queue)로 실패 이벤트 보관

## 6) 보안
- provider별 웹훅 서명 검증 필수
- 내부 이벤트 저장 전 PII 최소화
- 운영 콘솔에서 이벤트 감사 로그 조회 가능
