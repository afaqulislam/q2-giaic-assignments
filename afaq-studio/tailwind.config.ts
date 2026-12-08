import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f4f1ea",
        ink: "#10211c",
        forest: "#0e3b31",
        moss: "#1f5c4b",
        sage: "#dfe8e1",
        clay: "#e6dccb",
        accent: "#ccf27e",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,33,28,0.04), 0 16px 40px -24px rgba(16,33,28,0.25)",
        lift: "0 24px 60px -32px rgba(16,33,28,0.35)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.22, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
