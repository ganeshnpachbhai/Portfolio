/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Theme: Earthy Editorial
        ivory: {
          DEFAULT: '#F3EBDD',
          warm: '#F3EBDD',
          light: '#FAF6F0',
          dark: '#EAE1D1'
        },
        forest: {
          DEFAULT: '#243B2F',
          dark: '#1A2C23',
          deep: '#13211A',
          light: '#314E3F',
          muted: '#3D5A4A'
        },
        terracotta: {
          DEFAULT: '#C56845',
          dark: '#AC5332',
          light: '#D47B5A',
          pale: '#F4E5DF'
        },
        mustard: {
          DEFAULT: '#D6AE65',
          dark: '#BE9447',
          light: '#E2C382',
          pale: '#FBF5E8'
        },
        charcoal: {
          DEFAULT: '#292923',
          dark: '#1D1D19',
          light: '#3D3D35',
          muted: '#636356',
          faint: '#8E8E7E'
        },
        sage: {
          DEFAULT: '#A7B19A',
          light: '#BFC8B3',
          dark: '#8C987E',
          pale: '#EFF2EC'
        },
        sand: {
          DEFAULT: '#E7DDCC',
          light: '#F0E8D9',
          dark: '#D8CCA8',
          border: '#D5C9B3'
        },

        // Dark Theme: Earthy Editorial Dark Palette
        earthDark: {
          bg: '#191B18',          // Background
          surface: '#222620',     // Secondary Background
          card: '#292E27',        // Card Background
          text: '#F3EBDD',        // Primary Text
          muted: '#C2C4B8',       // Secondary Text
          accent: '#A7B19A',      // Primary Accent (Soft Sage)
          mustard: '#D6AE65',     // Secondary Accent (Muted Mustard)
          terracotta: '#C56845',  // Terracotta Accent
          border: '#41473E',      // Border
          borderLight: '#555C51'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Mono"', '"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 4px 20px -2px rgba(41, 41, 35, 0.08), 0 2px 6px -1px rgba(41, 41, 35, 0.04)',
        'editorial-dark': '0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 2px 6px -1px rgba(0, 0, 0, 0.2)',
        'editorial-lg': '0 12px 32px -4px rgba(41, 41, 35, 0.12), 0 4px 12px -2px rgba(41, 41, 35, 0.06)',
        'editorial-lg-dark': '0 12px 32px -4px rgba(0, 0, 0, 0.5), 0 4px 12px -2px rgba(0, 0, 0, 0.3)',
        'plate': '4px 4px 0px 0px #243B2F',
        'plate-dark': '4px 4px 0px 0px #41473E',
        'plate-terracotta': '4px 4px 0px 0px #C56845',
        'plate-sage-dark': '4px 4px 0px 0px #A7B19A',
        'plate-sm': '2px 2px 0px 0px #243B2F',
        'plate-sm-dark': '2px 2px 0px 0px #41473E',
      },
      borderWidth: {
        '1': '1px',
      }
    },
  },
  plugins: [],
}
