import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      colors: {
        corporate: {
          bg: "var(--bg-primary)",
          surface: "var(--bg-surface)",
          text: "var(--text-primary)",
          muted: "var(--text-muted)",
          border: "var(--border-subtle)",
          accent: "var(--accent-primary)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
