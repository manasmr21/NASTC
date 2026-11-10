import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      none: "0px",
      sm: "2px",
      DEFAULT: "4px",
      md: "6px",
      lg: "8px",
      xl: "12px",
      "2xl": "16px",
      "3xl": "24px",
      full: "9999px",
    },
    extend: {
      screens: {
        xs: "480px",
      },
      colors: {
        brand: {
          DEFAULT: "#8a1422",
          dark: "#6e0e1a",
          light: "#a81c2d",
          accent: "#c41e3a",
          glow: "#e63946",
          soft: "#faede9",
          line: "#f0d5cc",
        },
        ivory: {
          DEFAULT: "#faf5f0",
          50: "#fdfbf9",
          100: "#faf5f0",
          200: "#f5ece3",
          300: "#ede0d4",
        },
        ink: {
          DEFAULT: "#231618",
          muted: "#5c4a47",
          light: "#7a6a68",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        display: ["var(--font-cormorant)", "var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        cormorant: ["var(--font-cormorant)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "card-reveal": "cardEntrance 0.85s cubic-bezier(0.16, 1, 0.3, 1) both",
        "reveal-1": "revealText 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both",
        "reveal-2": "revealText 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.25s both",
        "reveal-3": "revealText 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both",
        "reveal-4": "revealText 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.55s both",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.75" },
        },
        revealText: {
          "0%": { opacity: "0", transform: "translateY(24px)", filter: "blur(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)", filter: "blur(0px)" },
        },
        cardEntrance: {
          "0%": { opacity: "0", transform: "translateY(32px) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
