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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'bg-dark': 'var(--bg-dark)',
        'bg-mid': 'var(--bg-mid)',
        'bg-light': 'var(--bg-light)',
        gold: 'var(--gold)',
        'gold-opacity': 'var(--gold-opacity)',
        'gold-pale': 'var(--gold-pale)',
        cream: 'var(--cream)',
        red: 'var(--red)',
        'red-light': 'var(--red-light)',
        'red-shadow': 'var(--red-shadow)',
        text: 'var(--text)',
        'text-muted': 'var(--text-muted)',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'header-gradient': 'var(--header-background)',
        'hero-gradient': 'var(--hero-background)',
      },
    },
  },
  plugins: [],
}

export default config
