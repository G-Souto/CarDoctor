import type { Config } from "tailwindcss"

const config: Config = {
  // O tema é controlado pelo atributo data-theme no <html> (ver ThemeToggle)
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/globals.css",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-to-b": "linear-gradient(to bottom, #007BFF, #0D4F83)",
      },
      boxShadow: {
        "custom-shadow": "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
      },
      colors: {
        "azul-escuro": "#0D4F83",
        // Cores que mudam com o tema (valores em src/styles/shared.css)
        fundo: "rgb(var(--cd-bg) / <alpha-value>)",
        superficie: "rgb(var(--cd-surface) / <alpha-value>)",
        texto: "rgb(var(--cd-fg) / <alpha-value>)",
      },
      screens: {
        "xs": "320px",
      },
      plugins: [],
    },
  },
}
export default config
