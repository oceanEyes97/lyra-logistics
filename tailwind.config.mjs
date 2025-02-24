import { fontFamily } from "tailwindcss/defaultTheme";
const flowbite = require("flowbite-react/tailwind");
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    flowbite.content(),
  ],
  theme: {
    extend: {
      fontFamily: {
        lato: "var(--font-lato)", // Use the CSS variable
      },
      fontSize: {
        h1: ["64px", { fontWeight: "900" }], // Lato Black
        h2: ["48px", { fontWeight: "900" }], // Lato Black
        h3: ["32px", { fontWeight: "900" }], // Lato Black
        h4: ["24px", { fontWeight: "700" }], // Lato Bold
        h5: ["16px", { fontWeight: "700" }], // Lato Bold
        base: ["16px", { fontWeight: "400" }], // Lato Regular
        bold: ["16px", { fontWeight: "700" }], // Lato Bold
        small: ["12px", { fontWeight: "400" }], // Lato Regular
        xsmall: ["10px", { fontWeight: "400" }], // Lato Regular
        label: ["14px", { fontWeight: "700" }], // Lato Bold
        link: ["14px", { fontWeight: "400" }], // Lato Regular
        big: ["24px", { fontWeight: "400" }], // Lato Regular
        italic: ["16px", { fontWeight: "400" }], // Lato Italic
      },
      backgroundImage: {
        "not-found": "url('/Backgrounds/not-found.webp')",
      },
      colors: {
        oxfordBlue: "#101B32",
        orangeWeb: "#FDAB17",
        blueGray: "#6596CF",
        skyBlue: "#71CBE9",
        neonBlue: "#4D5CFF",
        conquellcot: "#FF3C00",
      },
    },
    screens: {
      sm: "320px",
      // => @media (min-width: 640px) { ... }
      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1440px",
      // => @media (min-width: 1280px) { ... }
      "2xl": "2560px",
      // => @media (min-width: 1280px) { ... }
    },
  },
  plugins: [flowbite.plugin()],
};
