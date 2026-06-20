/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        violet: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
        brand: {
          purple: '#6C3CFF',
          violet: '#A855F7',
          pink: '#EC4899',
          amber: '#F59E0B',
          rose: '#FB7185',
        },
        surface: {
          light: '#F8FAFC',
          card: '#FFFFFF',
          dark: '#0F172A',
          'card-dark': '#1E293B',
        },
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(108,60,255,0.08), 0 2px 8px rgba(0,0,0,0.04)',
        'glass-lg': '0 20px 60px rgba(108,60,255,0.12), 0 4px 16px rgba(0,0,0,0.06)',
        'glass-hover': '0 20px 60px rgba(108,60,255,0.18), 0 8px 24px rgba(0,0,0,0.08)',
        'glow-purple': '0 0 30px rgba(108,60,255,0.3)',
        'glow-pink': '0 0 30px rgba(236,72,153,0.3)',
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 24px rgba(108,60,255,0.12), 0 2px 8px rgba(0,0,0,0.04)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6C3CFF 0%, #A855F7 50%, #EC4899 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #F59E0B 0%, #FB7185 100%)',
        'gradient-blue': 'linear-gradient(135deg, #3B82F6 0%, #6C3CFF 100%)',
        'gradient-green': 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
        'gradient-amber': 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
        'gradient-teal': 'linear-gradient(135deg, #14B8A6 0%, #3B82F6 100%)',
        'mesh-light': 'radial-gradient(at 40% 20%, #EDE9FE 0%, transparent 50%), radial-gradient(at 80% 0%, #FCE7F3 0%, transparent 50%), radial-gradient(at 0% 50%, #F0FDF4 0%, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'blob': 'blob-morph 8s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
    },
  },
  plugins: [],
};
