import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f4f6ee",
        foreground: "#16351f",
        primary: "#173f26",
        leaf: "#315f3c",
        moss: "#dff4bd",
        mint: "#cfe3c2",
        clay: "#b86b33",
        sand: "#ece6d6",
        cream: "#f9fdf0",
        border: "#d3dfcb"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "Cambria", "serif"]
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20, 54, 29, 0.06), 0 12px 32px -12px rgba(20, 54, 29, 0.18)",
        lift: "0 2px 4px rgba(20, 54, 29, 0.06), 0 24px 48px -16px rgba(20, 54, 29, 0.28)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem"
      }
    }
  },
  plugins: []
} satisfies Config;
