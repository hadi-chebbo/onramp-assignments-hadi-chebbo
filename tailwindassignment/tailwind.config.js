/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        light: {
          background: "#F8FAFC",
          surface: "#FFFFFF",
          text: "#0F172A",
          muted: "#64748B",
        },

        dark: {
          background: "#0F172A",
          surface: "#1E293B",
          text: "#F1F5F9",
          muted: "#94A3B8",
        },
      },
    },
  },
  plugins: [],
};
