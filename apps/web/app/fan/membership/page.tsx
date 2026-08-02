const plans = [
  {
    name: "Basic",
    price: "$9/mo",
    description: "아티스트 업데이트와 기본 커뮤니티 접근",
  },
  {
    name: "Pro",
    price: "$19/mo",
    description: "실시간 채팅, 프리미엄 콘텐츠, 우선 답변",
  },
  { name: "VIP", price: "$49/mo", description: "한정 이벤트와 개인 맞춤 혜택" },
] as const;

export default function MembershipPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: 24,
        background: "linear-gradient(135deg, #fff7ed 0%, #fef3c7 100%)",
        color: "#111827",
      }}
    >
      <section
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: 28,
          borderRadius: 24,
          background: "rgba(255,255,255,0.9)",
          border: "1px solid rgba(248, 113, 113, 0.24)",
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#f97316",
            fontWeight: 700,
          }}
        >
          Membership
        </p>
        <h1 style={{ margin: "10px 0 8px", fontSize: 32, lineHeight: 1.2 }}>
          멤버십 플랜을 골라보세요
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: 15,
            lineHeight: 1.7,
            color: "#475569",
            maxWidth: 640,
          }}
        >
          팬 경험을 더 깊게 만드는 플랜을 비교하고, 바로 이어지는 결제 흐름으로
          넘어갈 수 있습니다.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
            marginTop: 24,
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                padding: 20,
                borderRadius: 20,
                border: "1px solid #fcd34d",
                background: "#fffef8",
              }}
            >
              <h2 style={{ margin: "0 0 8px", fontSize: 20 }}>{plan.name}</h2>
              <p
                style={{
                  margin: "0 0 8px",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#b45309",
                }}
              >
                {plan.price}
              </p>
              <p style={{ margin: 0, lineHeight: 1.7, color: "#6b7280" }}>
                {plan.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
