/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          violet: '#4925D6',
          royal: '#3212A8',
          pink: '#ED1688',
          vibrant: '#712CEB',
          lavender: '#F2EDFF',
          lightPink: '#FFF0F7',
          offWhite: '#FCFAFF',
          dark: '#211B35',
          muted: '#777187',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-magenta-violet': 'linear-gradient(120deg, #ED1688, #712CEB, #4925D6)',
        'gradient-purple-royal': 'linear-gradient(120deg, #712CEB, #3212A8)',
        'gradient-pink-lavender': 'linear-gradient(120deg, #FFF0F7, #F2EDFF)',
        'gradient-soft-glow': 'radial-gradient(circle at 50% 50%, rgba(113, 44, 235, 0.08) 0%, rgba(237, 22, 136, 0.04) 45%, transparent 70%)',
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(73, 37, 214, 0.08)',
        'hover': '0 20px 40px -15px rgba(73, 37, 214, 0.16)',
        'glow-primary': '0 8px 32px 0 rgba(113, 44, 235, 0.3)',
        'glow-pink': '0 8px 32px 0 rgba(237, 22, 136, 0.25)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.9', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        }
      }
    },
  },
  plugins: [],
}
