/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: "var(--background)",
        ink: "var(--foreground)",
        surface: "var(--surface)",
        line: "var(--line)",
        muted: "var(--muted)",
        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        success: "var(--success)",
        danger: "var(--danger)",
      },
      boxShadow: {
        card: "0 30px 60px rgba(74, 45, 26, 0.12)",
      },
      borderRadius: {
        shell: "28px",
      },
    },
  },
  plugins: [],
};
