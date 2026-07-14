import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sora)', 'var(--font-inter)', 'sans-serif'],
        display: ['var(--font-sora)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        background: '#0D1117',
        surface: '#161B22',
        border: '#21262D',
        accent: {
          blue: '#2962FF',
          purple: '#7C3AED',
          cyan: '#00D4FF',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #2962FF, #7C3AED)',
        'gradient-brand-r': 'linear-gradient(135deg, #7C3AED, #2962FF)',
        'gradient-dark': 'linear-gradient(135deg, #0D1117, #161B22)',
        'gradient-glow': 'radial-gradient(ellipse at center, rgba(41,98,255,0.15) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'mesh-move': 'mesh-move 20s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(41,98,255,0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(124,58,237,0.6), 0 0 80px rgba(41,98,255,0.2)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'mesh-move': {
          '0%': { transform: 'translate(0%, 0%) rotate(0deg)' },
          '33%': { transform: 'translate(5%, -5%) rotate(120deg)' },
          '66%': { transform: 'translate(-5%, 5%) rotate(240deg)' },
          '100%': { transform: 'translate(0%, 0%) rotate(360deg)' },
        },
      },
      boxShadow: {
        'glow-blue': '0 0 30px rgba(41,98,255,0.3)',
        'glow-purple': '0 0 30px rgba(124,58,237,0.3)',
        'glow-brand': '0 0 40px rgba(41,98,255,0.2), 0 0 80px rgba(124,58,237,0.1)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}

export default config
