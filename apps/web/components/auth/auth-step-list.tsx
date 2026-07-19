interface AuthStepListProps {
  steps: string[];
}

export function AuthStepList({ steps }: AuthStepListProps) {
  return (
    <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>
      {steps.map((step, index) => (
        <li key={step} style={{ color: "#111827", lineHeight: 1.6 }}>
          <strong style={{ marginRight: 8 }}>{index + 1}.</strong>
          {step}
        </li>
      ))}
    </ol>
  );
}
