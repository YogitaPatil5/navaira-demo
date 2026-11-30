import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        ink2: "rgb(var(--ink-2) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        bg: "rgb(var(--bg) / <alpha-value>)",
        "bg-soft": "rgb(var(--bg-soft) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        brand: {
          navy: "#0D1B3D",
          blue: "#2563C9",
          teal: "#0FA3A3",
          green: "#23B26D",
          yellow: "#F2B705",
          orange: "#F5793B",
          purple: "#7A45D1",
        },
      },
      backgroundImage: {
        spectrum:
          "linear-gradient(90deg,#16264D 0%,#2563C9 18%,#0FA3A3 36%,#23B26D 54%,#F2B705 70%,#F5793B 85%,#7A45D1 100%)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1160px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(22,33,62,.06), 0 2px 8px rgba(22,33,62,.05)",
        md: "0 8px 24px rgba(22,33,62,.10), 0 2px 6px rgba(22,33,62,.06)",
        lg: "0 24px 60px rgba(22,33,62,.16)",
      },
      borderRadius: {
        sm: "10px",
        DEFAULT: "16px",
        lg: "24px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up .6s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
