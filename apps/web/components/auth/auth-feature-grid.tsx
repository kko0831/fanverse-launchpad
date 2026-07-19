import { authTheme } from "./theme";

interface AuthFeatureGridProps {
  items: ReadonlyArray<{
    title: string;
    description: string;
  }>;
}

export function AuthFeatureGrid({ items }: AuthFeatureGridProps) {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16,
      }}
    >
      {items.map((item) => (
        <article
          key={item.title}
          style={{
            padding: 20,
            border: `1px solid ${authTheme.palette.line}`,
            borderRadius: authTheme.radius.lg,
            background: authTheme.palette.paper,
            boxShadow: authTheme.shadow.card,
          }}
        >
          <h3 style={{ margin: "0 0 8px", fontSize: 18 }}>{item.title}</h3>
          <p
            style={{
              margin: 0,
              color: authTheme.palette.text,
              lineHeight: 1.7,
            }}
          >
            {item.description}
          </p>
        </article>
      ))}
    </section>
  );
}
