import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FAF7F2",
          soft: "#F5F0E7",
          card: "#FDFBF7",
        },
        ink: {
          DEFAULT: "#1A1512",
          muted: "#574F48",
          subtle: "#786F66",
          panel: "#1B1612",
          panelBorder: "#302822",
        },
        terracotta: {
          DEFAULT: "#B5532A",
          hover: "#9C4521",
          soft: "#F4E5DE",
        },
        teal: {
          DEFAULT: "#2B6963",
          soft: "#E7F0EE",
          muted: "#3E7A74",
        },
        stone: {
          border: "#E4DDD2",
          strong: "#D3C9BA",
          warm: "#EDE6DA",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
