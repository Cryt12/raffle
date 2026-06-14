/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#041226",
          900: "#071a34",
          850: "#0b2342",
          800: "#102a4c",
        },
        gold: {
          300: "#ffe58a",
          400: "#f8cf55",
          500: "#eabf3f",
          600: "#bd8f20",
        },
        aqua: "#53d6c7",
        coral: "#ff9b8f",
      },
      boxShadow: {
        glow: "0 0 28px rgba(248, 207, 85, 0.35)",
        panel: "0 16px 60px rgba(0, 0, 0, 0.3)",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        monoled: ["Roboto Mono", "SFMono-Regular", "Consolas", "monospace"],
      },
      animation: {
        scan: "scan 5s linear infinite",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};
