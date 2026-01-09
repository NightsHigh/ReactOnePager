import type { Config } from "tailwindcss";

export default {
  content: ["./client/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif'],
        jura: ['Jura', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif'],
      },
      colors: {
        // Leo-Lov custom colors
        'leo-bg': '#FAFAFA',
        'leo-navy': '#2C3B6F',
        'leo-blue': '#002BC2',
        'leo-black': '#000000',
        'leo-white': '#FFFFFF',
      },
    },
  },
} satisfies Config;
