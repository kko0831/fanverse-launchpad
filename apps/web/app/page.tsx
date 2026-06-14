import Link from "next/link";

const routes = [
  ["/login", "Login"],
  ["/signup", "Sign Up"],
  ["/feed", "Home Feed"],
  ["/community", "Community List"],
  ["/community/new", "Write Post"],
  ["/messages", "Artist Message Inbox"],
  ["/membership", "Membership Plan"],
  ["/membership/status", "Subscription Status"],
  ["/me", "My Profile"],
  ["/me/notifications", "Notification Settings"]
] as const;

export default function WebHomePage() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Fanverse Web IA</h1>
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
