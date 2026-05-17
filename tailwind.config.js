/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        macaron: {
          cream: "#FFF2CC",
          mint: "#D4F1F9",
          pink: "#FFD9E6",
          lavender: "#E0D4FF",
          peach: "#FFE4D6",
          lilac: "#F3E8FF",
        },
        ink: {
          DEFAULT: "#5C4B5A",
          muted: "#9B8B99",
          soft: "#C4BAC6",
        },
      },
      fontFamily: {
        display: ["Nunito", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(92, 75, 90, 0.12)",
        float: "0 8px 32px -8px rgba(212, 241, 249, 0.6)",
      },
      animation: {
        bounceSoft: "bounceSoft 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        bounceSoft: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
};
