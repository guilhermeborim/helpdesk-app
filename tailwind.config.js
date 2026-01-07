/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    colors: {
      transparent: "transparent",
      white: "#ffffff",
      gray: {
        100: "#151619",
        200: "#1e2024",
        300: "#535964",
        400: "#858b99",
        500: "#e3e5e8",
        600: "#f9fafa",
      },
      "blue-light": "#8996eb",
      "blue-base": "#5165e1",
      "blue-dark": "#2e3da3",
      "feedback-danger": "#d03e3e",
      "feedback-open": "#cc3d6a",
      "feedback-progress": "#355ec5",
      "feedback-done": "#508b26",
    },
    extend: {},
  },
  plugins: [],
};
