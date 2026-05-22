import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        bg: {
          DEFAULT: "#0a0a0a",
          2: "#0f0f0f",
          3: "#141414",
          4: "#1a1a1a",
        },
        accent: {
          DEFAULT: "#0088ff",
          dim: "rgba(0,136,255,0.1)",
          glow: "rgba(0,136,255,0.05)",
          border: "rgba(0,136,255,0.2)",
          light: "#3399ff",
        },
        ink: {
          DEFAULT: "#f0ede8",
          2: "rgba(240,237,232,0.55)",
          3: "rgba(240,237,232,0.3)",
          4: "rgba(240,237,232,0.1)",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          2: "rgba(255,255,255,0.12)",
        },
      },
      borderRadius: {
        sm: "2px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
