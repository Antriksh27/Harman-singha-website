import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'riccione': ['Riccione-Serial', 'serif'],
        'pp-neue': ['PP Neue Montreal', 'sans-serif'],
      },
      colors: {
        'brand-black': '#000000',
        'brand-white': '#ffffff',
      },
    },
  },
  plugins: [],
};
export default config;
