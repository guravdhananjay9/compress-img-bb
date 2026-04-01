import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'busy-green': '#6ccb59',
        'beaver-green': '#89eb75',
        'beaver-red': '#f7113b',
        'header-green': '#89eb75', 
        'dark-section': '#222222', 
        'light-gray': '#f5f5f5',
        'medium-gray': '#f0f0f0',
        'text-dark': '#333333',
        'text-gray': '#666666',
        'border-light': '#e0e0e0',
      },
      fontFamily: {
        sans: ['var(--typography-text-font-family)', 'Libre Franklin', 'sans-serif'],
        primary: ['var(--primary-font-family)', 'Satisfy', 'cursive'],
        secondary: ['var(--secondary-font-family)', 'Roboto Slab', 'serif'],
        text: ['var(--typography-text-font-family)', 'Libre Franklin', 'sans-serif'],
        accent: ['var(--typography-accent-font-family)', 'Roboto', 'sans-serif'],
        script: ['var(--primary-font-family)', 'Satisfy', 'cursive'],
      },
      backgroundImage: {
        'hero-pattern': "url('/images/hero-deck.jpg')",
        'timber-pattern': "url('/images/timber-deck.jpg')",
      },
      maxWidth: {
        'container': '1200px',
      },
      spacing: {
        '18': '4.5rem',
      }
    },
  },
  plugins: [],
};

export default config;