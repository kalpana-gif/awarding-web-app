import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0C10",
        paper: "#F7F8FC",
        citron: "#F3C623",
        sand: "#14161D",
        surface: "#14161D",
        line: "#2E3440",
        gold: "#E5B869",
        violet: "#6C5CE7",
        mist: "#A0AABB",
        live: "#00F5D4",
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
      keyframes: {
        "nav-select": {
          "0%": { transform: "scale(0.95)" },
          "55%": { transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" },
        },
        "nav-liquid": {
          "0%": { borderRadius: "0.72rem", filter: "brightness(1)" },
          "50%": { borderRadius: "1.05rem 0.62rem 1rem 0.72rem", filter: "brightness(1.05)" },
          "100%": { borderRadius: "0.72rem", filter: "brightness(1)" },
        },
        "star-movement-bottom": {
          "0%": { transform: "translate(0%, 0%)", opacity: "1" },
          "100%": { transform: "translate(-100%, 0%)", opacity: "0" },
        },
        "star-movement-top": {
          "0%": { transform: "translate(0%, 0%)", opacity: "1" },
          "100%": { transform: "translate(100%, 0%)", opacity: "0" },
        },
        "star-movement-left": {
          "0%": { transform: "translate(0%, 0%)", opacity: "1" },
          "100%": { transform: "translate(0%, -100%)", opacity: "0" },
        },
        "star-movement-right": {
          "0%": { transform: "translate(0%, 0%)", opacity: "1" },
          "100%": { transform: "translate(0%, 100%)", opacity: "0" },
        },
        "cta-select-pop": {
          "0%": { transform: "scale(0.92)", opacity: "0.7" },
          "55%": { transform: "scale(1.045)", opacity: "1" },
          "78%": { transform: "scale(0.985)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "nav-select": "nav-select 300ms cubic-bezier(0.22, 1, 0.36, 1)",
        "nav-liquid": "nav-liquid 520ms cubic-bezier(0.22, 1, 0.36, 1)",
        "star-movement-bottom": "star-movement-bottom linear infinite alternate",
        "star-movement-top": "star-movement-top linear infinite alternate",
        "star-movement-left": "star-movement-left linear infinite alternate",
        "star-movement-right": "star-movement-right linear infinite alternate",
        "cta-select-pop": "cta-select-pop 380ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
