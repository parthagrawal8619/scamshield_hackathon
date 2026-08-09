/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          50: '#f4f6fb',
          100: '#e7ebf5',
          200: '#c9d2e6',
          300: '#9fadd0',
          400: '#6c80ad',
          500: '#475d8c',
          600: '#324670',
          700: '#243658',
          800: '#182542',
          900: '#0d1830',
          950: '#070d1f',
        },
        brand: {
          50: '#eef4ff',
          100: '#dbe6ff',
          200: '#bdd0ff',
          300: '#8fb0ff',
          400: '#5b86ff',
          500: '#3461ff',
          600: '#1f43f5',
          700: '#1832d8',
          800: '#192bae',
          900: '#1a2c89',
        },
        risk: {
          safe: '#16a34a',
          safeSoft: '#dcfce7',
          suspicious: '#d97706',
          suspiciousSoft: '#fef3c7',
          high: '#ea580c',
          highSoft: '#ffedd5',
          critical: '#dc2626',
          criticalSoft: '#fee2e2',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(13,24,48,0.04), 0 4px 16px rgba(13,24,48,0.06)',
        card: '0 1px 3px rgba(13,24,48,0.05), 0 10px 30px rgba(13,24,48,0.08)',
        glow: '0 0 0 1px rgba(52,97,255,0.15), 0 8px 30px rgba(52,97,255,0.18)',
        danger: '0 0 0 1px rgba(220,38,38,0.18), 0 8px 30px rgba(220,38,38,0.18)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.3)', opacity: '0' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
        'float': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'scale-in': 'scale-in 0.4s ease-out both',
        'shimmer': 'shimmer 1.6s linear infinite',
        'pulse-ring': 'pulse-ring 1.8s cubic-bezier(0.2,0.6,0.3,1) infinite',
        'float': 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
