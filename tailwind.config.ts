import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0d1117",
        surface: "#161b22",
        border: "#30363d",
        text: "#c9d1d9",
        muted: "#8b949e",
        green: "#3fb950",
        cyan: "#58a6ff",
        yellow: "#e3b341",
        red: "#f85149",
        purple: "#bc8cff",
        orange: "#ffa657",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
