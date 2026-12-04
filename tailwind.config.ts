import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: "#1f242d", card: "#252b36", line: "#343b48", accent: "#7cf03d", mute: "#b9c0cc" },
    },
  },
  plugins: [],
};
export default config;
