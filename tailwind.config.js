/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          start: '#0f172a',
          end: '#1e293b',
        },
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)',
        },
        accent: {
          violet: '#8b5cf6',
          cyan: '#06b6d4',
        }
      },
      backdropBlur: {
        glass: '12px',
      },
      backgroundImage: {
        'main-gradient': 'linear-gradient(to bottom right, #0f172a, #1e293b)',
      }
    },
  },
  plugins: [],
}
