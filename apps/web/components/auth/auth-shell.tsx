import type { ReactNode } from "react";

interface AuthShellProps {
  kicker: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export function AuthShell({
  kicker,
  title,
  description,
  children,
  className,
}: AuthShellProps) {
  return (
    <section
      className={[
        "rounded-shell border border-line bg-surface p-6 shadow-card backdrop-blur",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="m-0 text-[11px] font-bold uppercase tracking-[0.22em] text-muted">
        {kicker}
      </p>
      <h2 className="mb-2 mt-3 text-[28px] font-semibold leading-[1.15] text-ink">
        {title}
      </h2>
      <p className="m-0 leading-7 text-[#59483d]">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}
