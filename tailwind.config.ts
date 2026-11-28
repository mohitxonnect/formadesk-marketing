import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24221f",
        paper: "#f5f2ec",
        brass: "#b88b55",
      },
    },
  },
  plugins: [],
};

export default config;
