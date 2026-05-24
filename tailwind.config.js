/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Marca Orselli Hnos
        brand: {
          navy: '#0F2E6E',       // azul profundo del header/precio
          navyDark: '#0A2458',   // sombra inferior del header
          orange: '#F07A1B',     // naranja botón "Salsas y encurtidos"
          orangeDark: '#D86612',
          red: '#E23B2B',        // rojo botón "Solo venta mayorista" / Finalizar
          redDark: '#C22B1D',
          yellow: '#F9C23C',     // badge "40 años"
          green: '#16A34A',      // botón WhatsApp
          cream: '#FFF8EC',      // fondo beige/crema de la página
          paper: '#FFFDF8',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        display: ['"Archivo Black"', '"Anton"', 'Impact', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 14px rgba(15, 46, 110, 0.08)',
        cardHover: '0 10px 28px rgba(15, 46, 110, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
}
