import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dark: {
          900: "#090D16", // Deepest background
          800: "#0F172A", // Surface / card background
          700: "#1E293B", // Elevated borders / lighter card
          600: "#334155", // Subtle borders
        },
        primary: {
          DEFAULT: "#10B981", // Emerald accent
          hover: "#059669",
          light: "#34D399",
          glow: "rgba(16, 185, 129, 0.15)",
        },
        secondary: {
          DEFAULT: "#8B5CF6", // Violet accent
          hover: "#7C3AED",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
