import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    { pattern: /^(bg|text|border|from|to|via)-elegant-(forest|grass|mint|cream|sage)/ },
    { pattern: /^text-elegant-cream\/\d+$/ },
    "section-title",
    "btn-primary",
    "btn-outline",
    "card-hover",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        elegant: {
          grass: "#2d6a4f",
          mint: "#40916c",
          sage: "#52b788",
          cream: "#d8f3dc",
          forest: "#1b4332",
        },
      },
      fontFamily: {
        sans: ["var(--font-noto-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
