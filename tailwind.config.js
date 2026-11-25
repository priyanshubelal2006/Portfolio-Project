
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        crimson: {
          DEFAULT: "#FF1E56",
          hover: "#E01449",
          glow: "rgba(255, 30, 86, 0.35)",
          50: "#FFF0F3",
          100: "#FFE2E8",
          200: "#FFC9D5",
          300: "#FFA0B5",
          400: "#FF6489",
          500: "#FF1E56",
          600: "#E01449",
          700: "#C70039",
          800: "#900C3F",
          900: "#581845",
        },

        mono: {
          base: "#08080A",
          surface: "#111114",
          card: "#151518",
          border: "#27272A",
          muted: "#71717A",
          light: "#A1A1AA",
          white: "#FFFFFF",
        },
      },

      boxShadow: {
        "crimson-sm": "0 4px 14px 0 rgba(255, 30, 86, 0.25)",
        "crimson-md": "0 8px 24px -4px rgba(255, 30, 86, 0.35)",
        "crimson-lg": "0 16px 36px -6px rgba(255, 30, 86, 0.45)",
      },

      backgroundImage: {
        "crimson-gradient":
          "linear-gradient(135deg, #FF1E56 0%, #C70039 100%)",
      },
    },
  },
  plugins: [],
};
