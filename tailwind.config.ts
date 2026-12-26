/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ignite: {
          black: '#09090B',
          obsidian: '#141417',
          charcoal: '#1F1F23',
          red: '#DC2626',
          crimson: '#B91C1C',
          orange: '#F97316',
          amber: '#FB923C',
          white: '#FFFFFF',
          alabaster: '#F8F6F4',
          ink: '#52525B',
          muted: '#A1A1AA',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'ignite-gradient': 'linear-gradient(135deg, #DC2626 0%, #F97316 100%)',
        'ignite-gradient-hover': 'linear-gradient(135deg, #B91C1C 0%, #EA580C 100%)',
        'ignite-radial': 'radial-gradient(circle at top right, rgba(249,115,22,0.22), transparent 48%), radial-gradient(circle at bottom left, rgba(220,38,38,0.20), transparent 52%)',
      },
      boxShadow: {
        'ignite-glow': '0 14px 40px -12px rgba(220, 38, 38, 0.45)',
        'card-soft': '0 18px 45px -24px rgba(9, 9, 11, 0.14)',
      },
    },
  },
  plugins: [],
};
