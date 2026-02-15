import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["ui-monospace", "'Cascadia Code'", "'Source Code Pro'", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        usely: {
          blue: "#0066FF",
          cyan: "#00E5FF",
          lime: "#39FF14",
          bg: "#0a0f1e",
        },
      },
      backgroundImage: {
        "gradient-space": "linear-gradient(180deg, #000000 0%, #0a0f1e 100%)",
        "gradient-cta": "linear-gradient(135deg, #0066FF 0%, #00E5FF 100%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      boxShadow: {
        "glow-blue": "0 0 30px rgba(0, 102, 255, 0.5)",
        "glow-cyan": "0 0 20px rgba(0, 229, 255, 0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
