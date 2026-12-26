module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['"Nunito"', "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#232052",
          dark: "#1b193f",
        },
        pink: {
          DEFAULT: "#f23a7a",
        },
        violet: {
          DEFAULT: "#6a6cf6",
        },
        heading: "#0b0b0f",
        border: "#e8e8ee",
      },
    },
  },
  plugins: [],
};
