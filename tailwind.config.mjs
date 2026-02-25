/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'brand-primary': 'var(--color-primary)',
        'brand-secondary': 'var(--color-secondary)',
        'brand-bg': 'var(--color-brand-bg)',
        'brand-text': 'var(--color-brand-text)',
        'brand-cta': 'var(--color-cta)',
        noir: {
          900: '#000000',
          800: '#1A1A1A',
          700: '#262626',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F4CF67',
          dark: '#B48F17',
        },
      },
      fontFamily: {
        heading: ['Playfair Display SC', 'serif'],
        body: ['Karla', 'sans-serif'],
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.05)',
        'md': '0 4px 6px rgba(0,0,0,0.1)',
        'lg': '0 10px 15px rgba(0,0,0,0.1)',
        'xl': '0 20px 25px rgba(0,0,0,0.15)',
      }
    },
  },
  plugins: [],
}
