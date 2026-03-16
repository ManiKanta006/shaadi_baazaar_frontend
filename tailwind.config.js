/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Mukta"', 'sans-serif'],
        accent: ['"Rozha One"', 'serif'],
        hindi: ['"Tiro Devanagari Hindi"', 'serif'],
      },
      colors: {
        marigold: {
          50: '#fff9eb',
          100: '#fef0c7',
          200: '#fedd89',
          300: '#fec94b',
          400: '#feb72b',
          500: '#f89b0f',
          600: '#dc7509',
          700: '#b6530a',
        },
        sindoor: {
          light: '#ffb3b3',
          DEFAULT: '#e63946',
          deep: '#c1121f',
        },
        haldi: {
          light: '#fff8e1',
          DEFAULT: '#ffd60a',
          deep: '#e9a200',
        },
        mehndi: {
          light: '#c8e6c9',
          DEFAULT: '#4a7c59',
          deep: '#2d5a3d',
        },
        shaadi: {
          cream: '#fdf6ec',
          gold: '#c8960c',
          darkgold: '#9a6f0a',
          maroon: '#7b1d1d',
          deepmaroon: '#4a0e0e',
          rose: '#f4a261',
          saffron: '#ff9500',
        },
        ivory: '#fdf6ec',
        ink: '#1a0a00',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'float': 'float 5s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200,150,12,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(200,150,12,0.6)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 24px rgba(200,150,12,0.3)',
        'gold-lg': '0 8px 40px rgba(200,150,12,0.4)',
        'maroon': '0 4px 24px rgba(123,29,29,0.3)',
      },
    },
  },
  plugins: [],
}
