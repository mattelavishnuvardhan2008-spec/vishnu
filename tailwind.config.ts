import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          lightest: '#E3F2FD',
          lighter: '#90CAF9',
          mid: '#42A5F5',
          darkest: '#0D47A1',
        }
      }
    },
  },
  plugins: [],
};
export default config;
