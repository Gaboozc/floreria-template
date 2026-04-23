/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        botanical: '#2d4a3e',   // verde botánico — acento principal
        blush:     '#f0c4c4',   // rosa pálido — acento secundario
        cream:     '#faf6f1',   // crema cálido — fondo base
        petal:     '#f5ebe0',   // crema más oscuro — secciones alternas
        gold:      '#c9a96e',   // dorado suave — detalles premium
        moss:      '#4a7c6f',   // verde musgo — hover y variante
        bark:      '#6b5c4e',   // marrón corteza — texto secundario
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
