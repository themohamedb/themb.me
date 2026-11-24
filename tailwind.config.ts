import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        surface: "#111111",
        "surface-alt": "#191818",
        border: {
          DEFAULT: "#242323",
          strong: "#2a2a2a",
        },
        muted: "#626264",
        ink: "#d4d4d4",
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        pill: "100px",
      },
    },
  },
  plugins: [],
};

export default config;
