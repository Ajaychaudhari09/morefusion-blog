import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          light: "color-mix(in srgb, var(--color-primary) 80%, white)",
          dark: "color-mix(in srgb, var(--color-primary) 80%, black)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
        },
        success: {
          DEFAULT: "var(--color-success)",
        },
        danger: {
          DEFAULT: "var(--color-danger)",
        },
        morphism: {
          glass: "rgba(255, 255, 255, 0.7)",
          "glass-border": "rgba(255, 255, 255, 0.2)",
          neumorph: "#e0e5ec",
          "neumorph-dark": "#a3b1c6",
        },
        background: {
          primary: "var(--color-background-primary)",
          secondary: "var(--color-background-secondary)",
          tertiary: "#eeeeee",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        neumorph: "9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255, 0.5)",
        "neumorph-inset": "inset 2px 2px 5px rgba(163,177,198,0.5), inset -2px -2px 5px rgba(255,255,255,0.5)",
      },
      animation: {
        "liquid-morph": "liquid-morph 10s ease-in-out infinite",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "slide-up": "slide-up 0.5s ease-out forwards",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
      },
      keyframes: {
        "liquid-morph": {
          "0%, 100%": { "border-radius": "40% 60% 70% 30% / 40% 50% 60% 50%" },
          "33%": { "border-radius": "70% 30% 50% 50% / 30% 30% 70% 70%" },
          "66%": { "border-radius": "100% 60% 60% 100% / 100% 100% 60% 60%" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
