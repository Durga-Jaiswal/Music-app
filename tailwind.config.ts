// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': 'var(--color-primary-dark-base)',
        'secondary-dark': 'var(--color-secondary-dark-base)',
        'tertiary-dark': 'var(--color-tertiary-dark-base)',
        'white-base': 'var(--color-white-dark-base)',


        'primary': 'var(--color-primary-base)',
        'secondary': 'var(--color-secondary-base)',
        'tertiary': 'var(--color-tertiary-base)',
        'white': 'var(--color-light-base)',
      },
    },
  },
  plugins: [],
};

export default config;
