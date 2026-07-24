import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0C10",
        surface: "#121319",
        border: "#22252E",
        foreground: "#EDEDF2",
        muted: "#8B8FA3",
        accent: "#8a5cf6",
        signal: "#f0409c",
        gold: "#ff8a3d",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
