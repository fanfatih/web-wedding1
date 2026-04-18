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
        sage: '#9DB4A3', // Sage Green lembut
        ivory: '#FAF9F6', // Putih gading
        charcoal: '#36454F', // Abu-abu gelap (pengganti hitam biar gak kaku)
        softgold: '#D4AF37', // Emas lembut buat aksen
      },
      // INI ADALAH UPDATE FONT BARU
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'], // Font calligraphic mewah buat judul
        sans: ['"Poppins"', 'sans-serif'], // Font bersih modern buat body
      },
    },
  },
  plugins: [],
};
export default config;