import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: "#ff8235",
          dark: "#e66c25",
          light: "#ff9d63",
        },
        navy: {
          DEFAULT: "#060912",
          light: "#0b101d",
          lighter: "#111827",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        "float-subtle": "float 4s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-4deg)" },
          "50%": { transform: "translateY(-15px) rotate(-2deg)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 10px 0px rgba(255,130,53,0.3)" },
          "50%": { boxShadow: "0 0 25px 2px rgba(255,130,53,0.6)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
