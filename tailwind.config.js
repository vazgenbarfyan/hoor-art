/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bone: "#F2EDE0",
        ink: "#0B0A08",
        wine: "#1A0F14",
        blood: "#9B1C1C",
        bloodDeep: "#6B0F0F",
        bloodLight: "#D14848",
        ember: "#C73030",
      },
      fontFamily: {
        display: ['"UnifrakturCook"', "serif"],
        hand: ['"Italianno"', "cursive"],
        scribble: ['"Caveat"', "cursive"],
        grotesque: ['"Cinzel"', "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
