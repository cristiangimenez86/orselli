# Orselli Hnos — Tienda Online (v0)

Primera versión de la tienda online de **Orselli Hnos.** (salsas y encurtidos,
40 años de trayectoria desde Fighiera). Construida con **React + Vite +
TailwindCSS**.

> ⚠️ Esta versión reproduce el diseño de referencia (aprox. 99% fidelidad) y
> permite navegar por los productos (búsqueda y filtros por categoría). **La
> lógica de carrito todavía no está implementada**: el panel lateral “Tu
> carrito” es visual y usa datos de ejemplo.

## Stack

- React 18 + Vite 6
- TailwindCSS 3 (paleta y componentes de marca personalizados)
- Íconos e ilustraciones en SVG propios (sin dependencias de UI externas)

## Scripts

```bash
npm install       # instalar dependencias
npm run dev       # modo desarrollo (http://localhost:5173)
npm run build     # build de producción en ./dist
npm run preview   # previsualizar el build
```

## Estructura

```
src/
  App.jsx                  # layout principal (grid + sidebar)
  index.css                # tailwind + tokens de marca
  data/products.js         # catálogo y carrito de ejemplo
  components/
    Header.jsx             # barra superior azul, nav, botones, carrito
    Hero.jsx               # banner "Tienda Online Orselli Hnos"
    SearchAndFilters.jsx   # buscador + chips de categorías
    ProductGrid.jsx        # grilla + "Ver todos los productos"
    ProductCard.jsx        # tarjeta de producto con badge y precio
    CartSidebar.jsx        # panel lateral "Tu carrito" (visual)
    FeaturesStrip.jsx      # tira de beneficios (4 columnas)
    ProductJar.jsx         # ilustración SVG de frasco/botella
    Logo.jsx               # logo Orselli Hnos en SVG
    Icons.jsx              # set de íconos SVG reutilizables
```

## Paleta de marca

Definida en `tailwind.config.js` bajo `theme.extend.colors.brand`:

- `navy` / `navyDark` — azul profundo del header
- `orange` — botón "Salsas y encurtidos"
- `red` — botón "Solo venta mayorista" y precios destacados
- `yellow` — badge "40 años"
- `green` — botón WhatsApp
- `cream` — fondo general de la página

## Próximos pasos sugeridos

- [ ] Context/reducer para el estado del carrito
- [ ] Página de detalle de producto (ruta `/producto/:id`)
- [ ] Checkout con cálculo de envío y mínimo mayorista ($8.000)
- [ ] Reemplazar ilustraciones SVG por fotografías reales de los productos
- [ ] Integración con WhatsApp Business API para "Pedir por WhatsApp"
- [ ] Panel admin para editar catálogo y precios
