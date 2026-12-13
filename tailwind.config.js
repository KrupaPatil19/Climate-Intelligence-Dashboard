/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        climate: {
          bg: '#040d12',
          'bg-subtle': '#07161f',
          surface: 'rgba(9, 29, 39, 0.65)',
          'surface-light': 'rgba(15, 44, 58, 0.55)',
          'surface-solid': '#0a2330',
          panel: 'rgba(13, 37, 49, 0.75)',
          border: 'rgba(255, 255, 255, 0.09)',
          'border-highlight': 'rgba(0, 229, 255, 0.25)',
          primary: '#00e5ff',
          'primary-glow': '#00f0ff',
          accent: '#14b8a6',
          teal: '#0d9488',
          cyan: '#06b6d4',
          emerald: '#10b981',
          amber: '#f59e0b',
          rose: '#f43f5e',
          text: '#f1f5f9',
          muted: '#94a3b8',
          subtle: '#64748b'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glass': '0 20px 50px rgba(0, 0, 0, 0.45), 0 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        'glass-highlight': '0 20px 50px rgba(0, 229, 255, 0.12), 0 0 2px 1px rgba(0, 229, 255, 0.3) inset',
        'glass-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'cyan-glow': '0 0 25px rgba(0, 229, 255, 0.35)',
        'teal-glow': '0 0 25px rgba(20, 184, 166, 0.35)',
      },
      backdropBlur: {
        'xs': '2px',
        '2xl': '32px',
        '3xl': '48px',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'rain': 'rain 0.8s linear infinite',
        'globe-spin': 'globe-spin 26s linear infinite',
        'orbit-spin': 'orbit-spin 34s linear infinite',
        'orbit-spin-reverse': 'orbit-spin-reverse 46s linear infinite',
        'drift': 'drift 9s ease-in-out infinite',
        'globe-in': 'globe-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        rain: {
          '0%': { transform: 'translateY(-100%)', opacity: '0.6' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        'globe-spin': {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '-200% 0%' },
        },
        'orbit-spin': {
          '0%': { transform: 'rotateX(72deg) rotateZ(0deg)' },
          '100%': { transform: 'rotateX(72deg) rotateZ(360deg)' },
        },
        'orbit-spin-reverse': {
          '0%': { transform: 'rotateX(72deg) rotateZ(360deg)' },
          '100%': { transform: 'rotateX(72deg) rotateZ(0deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0px, 0px)', opacity: '0.5' },
          '50%': { transform: 'translate(-4px, -10px)', opacity: '1' },
        },
        'globe-in': {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      }
    },
  },
  plugins: [],
}
