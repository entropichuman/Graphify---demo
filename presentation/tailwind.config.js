/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Design system tokens from the build prompt.
        brand: {
          green: "#1a5c45",
          tealLight: "#e1f5ee",
          tealMid: "#5dcaa5",
          purpleLight: "#eeedfe",
          purpleText: "#534ab7",
          amberLight: "#faeeda",
          ink: "#1c2320",
          inkMuted: "#5a6b64",
          rule: "#e5e9e7",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      fontWeight: {
        // Strictly 400 and 500 per the design system.
        normal: "400",
        medium: "500",
      },
      borderRadius: {
        card: "12px",
      },
      borderWidth: {
        hair: "0.5px",
      },
    },
  },
  plugins: [],
};
