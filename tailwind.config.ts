import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#152E28',
          mid: '#1E4038',
          base: '#3EA38C',
          soft: '#568773',
          light: '#7BB09E',
          pale: '#EAF3EF',
          lime: '#8FCC5A',
        },
        surf: {
          DEFAULT: '#F6F7F5',
          2: '#F0F2EE',
        },
        ink: {
          DEFAULT: '#12121A',
          mid: '#2C2C38',
        },
        muted: '#6B6E68',
        bdr: {
          DEFAULT: '#E4E6E2',
          2: '#D8DBD4',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#F5E6A3',
          pale: '#FDF8EC',
        },
        danger: '#C94038',
        warn: '#D4820A',
      },
      borderRadius: {
        sm: '5px',
        md: '9px',
        lg: '14px',
        xl: '20px',
        '2xl': '28px',
        pill: '9999px',
      },
      boxShadow: {
        xs: '0 1px 4px rgba(0,0,0,.06)',
        sm: '0 2px 10px rgba(0,0,0,.07),0 1px 3px rgba(0,0,0,.05)',
        md: '0 6px 24px rgba(0,0,0,.09),0 2px 6px rgba(0,0,0,.06)',
        lg: '0 20px 56px rgba(0,0,0,.12),0 4px 14px rgba(0,0,0,.07)',
        green: '0 8px 32px rgba(46,102,82,.2)',
      },
      fontFamily: {
        sans: ['var(--font-host-grotesk)', 'sans-serif'],
      },
      fontSize: {
        body: ['15px', { lineHeight: '1.5' }],
      },
      letterSpacing: {
        tight: '-0.04em',
      },
    },
  },
  plugins: [],
}

export default config
