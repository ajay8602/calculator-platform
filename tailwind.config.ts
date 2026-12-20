import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#15231f",
        muted: "#66736d",
        forest: "#176b50",
        mint: "#eaf5ef",
        canvas: "#f7f9f6",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(24, 55, 42, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
