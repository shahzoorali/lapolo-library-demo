import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: "var(--navy)",
        oxblood: "var(--oxblood)",
        cream: "var(--cream)",
        gold: "var(--gold)",
        charcoal: "var(--charcoal)",
        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        muted: "var(--muted)",
        hairline: "var(--hairline)",
        card: "var(--card)",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
