/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        steam: 'steam 1.5s ease-in-out infinite',
      },
      keyframes: {
        steam: {
          '0%': { opacity: 0, transform: 'translateY(0)' },
          '50%': { opacity: 0.5, transform: 'translateY(-12px)' },
          '100%': { opacity: 0, transform: 'translateY(-24px)' },
        },
      },
      screens: {
        xs: "320px", // new custom breakpoint
      },
    },
  },
  plugins: [],
};
