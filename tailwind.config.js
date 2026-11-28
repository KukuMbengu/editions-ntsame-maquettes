// Les couleurs, polices et arrondis viennent de variables CSS définies par chaque piste (src/theme/theme.css).
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        accent2: 'rgb(var(--accent-2) / <alpha-value>)',
        paper: 'rgb(var(--bg) / <alpha-value>)',
        alt: 'rgb(var(--bg-alt) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        dark: 'rgb(var(--dark) / <alpha-value>)',
      },
      fontFamily: { head: 'var(--font-head)', body: 'var(--font-body)' },
      borderRadius: { theme: 'var(--radius)' },
      maxWidth: { wrap: '1240px' },
    },
  },
  plugins: [],
}
