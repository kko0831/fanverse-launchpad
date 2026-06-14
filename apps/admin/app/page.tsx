import Link from "next/link";

const routes = [
  ["/dashboard", "KPI Dashboard"],
  ["/content", "Content Operations"],
  ["/moderation", "Community Moderation"],
  ["/membership", "Membership Operations"]
] as const;

export default function AdminHomePage() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Fanverse Admin IA</h1>
      <ul>
        {routes.map(([href, label]) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
