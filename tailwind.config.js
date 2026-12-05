/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      fontFamily: {
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro SC"',
          '"PingFang SC"',
          '"Sora"',
          '"Noto Sans SC"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
        body: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"SF Pro SC"',
          '"PingFang SC"',
          '"Sora"',
          '"Noto Sans SC"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "spring-glass": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      animation: {
        "glass-reveal": "glassReveal 0.75s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
      keyframes: {
        glassReveal: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
