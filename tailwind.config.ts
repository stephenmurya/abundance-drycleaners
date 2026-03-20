import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          600: "#2563EB",
          700: "#1E40AF",
          800: "#1E3A8A"
        },
        slate: {
          850: "#1F2937"
        },
        fresh: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          600: "#059669"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 64px -30px rgba(30, 64, 175, 0.32)"
      },
      backgroundImage: {
        "soft-radial":
          "radial-gradient(circle at top right, rgba(219, 234, 254, 0.9), transparent 32%), radial-gradient(circle at bottom left, rgba(209, 250, 229, 0.8), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
