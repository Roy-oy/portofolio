import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
        colors: {
          background: "var(--background)",
          foreground: "var(--foreground)",
          brand: {
            50: '#fff1f1',
            100: '#fde8e8',
            200: '#fecaca',
            300: '#f49a9a',
            400: '#e05353',
            500: '#B22222',
            600: '#9b1b1b',
            700: '#8B0000',
            800: '#5c0000',
            900: '#4C0000',
            DEFAULT: '#B22222',
          },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
    },
  },
  plugins: [],
};

export default config;
