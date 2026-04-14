/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        linen: {
          DEFAULT: '#F5ECD7',
          dark: '#EDD9B4',
        },
        fern: {
          DEFAULT: '#4A6741',
          dark: '#3A5232',
          light: '#6A8A60',
        },
        terracotta: {
          DEFAULT: '#C67B5C',
          light: '#D9967C',
          pale: '#F2DDD5',
        },
        blackberry: {
          DEFAULT: '#2C1E3D',
          light: '#4A3860',
        },
        cream: '#FAF6EE',
        sage: '#8FA882',
        bark: '#7A5C4A',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-medium': 'floatMedium 4s ease-in-out infinite',
        'fade-in-hero': 'fadeInHero 1.4s cubic-bezier(0.16,1,0.3,1) 0.6s both',
        'hero-sub': 'fadeInHero 1s cubic-bezier(0.16,1,0.3,1) 1.2s both',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--rot, 0deg))' },
          '50%': { transform: 'translateY(-8px) rotate(var(--rot, 0deg))' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--rot, 0deg))' },
          '50%': { transform: 'translateY(-5px) rotate(var(--rot, 0deg))' },
        },
        fadeInHero: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};