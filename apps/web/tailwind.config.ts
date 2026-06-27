import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        olive: {
          DEFAULT: '#2F4D34',
          dark: '#2C4A2E',
        },
        gold: {
          DEFAULT: '#C7A24A',
          dark: '#B8860B',
        },
        sand: {
          DEFAULT: '#F2F2EB',
        },
        sage: {
          DEFAULT: '#E8EDE8',
        },
        parchment: {
          DEFAULT: '#F7F3EC',
        },
        stone: {
          DEFAULT: '#6B6B6B',
        },
        charcoal: {
          DEFAULT: '#222222',
        },
      },
      fontFamily: {
        display: ['Lora', 'Georgia', 'serif'],
        ui: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
