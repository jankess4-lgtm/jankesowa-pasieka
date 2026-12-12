import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#166534",
          greenDark: "#14532d",
          brown: "#92400E",
          brownDark: "#78350f",
          cream: "#F5EDE4",
          creamDark: "#EDE0D0",
          gold: "#D97706",
          goldDark: "#B45309",
        },
        honey: {
          night: "#140c05",
          bark: "#1c1208",
          cream: "#fbf7f0",
          gold: "#d98a12",
          glow: "#f0a81c",
          deep: "#9a5b08",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
