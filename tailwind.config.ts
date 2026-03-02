import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    { pattern: /^(bg|text|border|placeholder)-tech-(black|darker|card|border|muted|muted-light)/ },
    { pattern: /^(bg|text|border)-accent(-hover|-dim)?/ },
    { pattern: /^(bg|text|border)-accent\/\d+/ },
    "section-title",
    "btn-primary",
    "btn-outline",
    "card-hover",
  ],
  theme: {
    extend: {
      colors: {
        tech: {
          black: "#0a0a0a",
          darker: "#050505",
          card: "#171717",
          border: "#262626",
          muted: "#737373",
          "muted-light": "#a3a3a3",
        },
        accent: {
          DEFAULT: "#22d3ee",
          hover: "#06b6d4",
          dim: "#22d3ee26",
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
