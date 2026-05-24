import { useCallback } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import CartSidebar from './components/CartSidebar.jsx'
import FeaturesStrip from './components/FeaturesStrip.jsx'
import { SAMPLE_CART } from './data/products.js'

export default function App() {
  // En esta primera versión el carrito es sólo visual (datos de ejemplo).
  // El badge del icono muestra productos distintos (igual que en la referencia).
  const cartCount = SAMPLE_CART.length

  const handleScrollTo = useCallback((id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleSelectProduct = useCallback((product) => {
    // TODO iteración 2: abrir modal de detalle / agregar al carrito
    console.info('[Orselli] producto seleccionado:', product.id)
  }, [])

  return (
    <div className="min-h-full flex flex-col bg-[linear-gradient(180deg,#fff7e8_0%,#fffaf2_34%,#f6f8fb_100%)]">
      <Header cartCount={cartCount} onScrollTo={handleScrollTo} />

      <main className="flex-1">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 xl:px-8 pt-5 pb-10">
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_380px] gap-5 xl:gap-6">
            <div className="space-y-4 min-w-0">
              <Hero />
              <ProductGrid onSelectProduct={handleSelectProduct} />
              <FeaturesStrip />
            </div>

            <div className="xl:pt-0">
              <CartSidebar />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
