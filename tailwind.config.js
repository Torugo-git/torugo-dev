/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Obsidian & Champagne Gold design system
        obsidian: '#070709',
        surface: '#101014',
        elevated: '#16161C',
        ivory: '#F4F1EA',
        bone: '#E5E1D8',
        titanium: '#98958E',
        gold: {
          DEFAULT: '#C8A96E',
          light: '#DEC289',
          soft: '#DFC48C',
        },
      },
    },
  },
  plugins: [],
};
