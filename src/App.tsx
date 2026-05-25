import { useCallback, useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import CartSidebar from './components/CartSidebar'
import FeaturesStrip from './components/FeaturesStrip'
import {
  MAX_CART_QUANTITY,
  type CartItem,
  type Product,
} from './data/products'

const CART_STORAGE_KEY = 'orselli-cart'

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY)
      return saved ? JSON.parse(saved) as CartItem[] : []
    } catch {
      return []
    }
  })
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [shouldIssueInvoice, setShouldIssueInvoice] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems],
  )

  const cartQuantityByProduct = useMemo(() => {
    return cartItems.reduce<Record<string, number>>((acc, item) => {
      acc[item.productId] = item.quantity
      return acc
    }, {})
  }, [cartItems])

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    if (!toast) return undefined
    const timeoutId = window.setTimeout(() => setToast(null), 1800)
    return () => window.clearTimeout(timeoutId)
  }, [toast])

  const handleScrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleAddProduct = useCallback((product: Product) => {
    let reachedLimit = false

    setCartItems((current) => {
      const existing = current.find((item) => item.productId === product.id)

      if (existing) {
        reachedLimit = existing.quantity >= MAX_CART_QUANTITY
        return current.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: Math.min(MAX_CART_QUANTITY, item.quantity + 1),
              }
            : item,
        )
      }

      return [...current, { productId: product.id, quantity: 1 }]
    })

    setToast(
      reachedLimit
        ? `${product.name}: máximo ${MAX_CART_QUANTITY} unidades`
        : `${product.name} agregado al carrito`,
    )
  }, [])

  const handleIncrementItem = useCallback((productId: string) => {
    let reachedLimit = false

    setCartItems((current) =>
      current.map((item) =>
        {
          if (item.productId !== productId) return item
          reachedLimit = item.quantity >= MAX_CART_QUANTITY
          return {
            ...item,
            quantity: Math.min(MAX_CART_QUANTITY, item.quantity + 1),
          }
        },
      ),
    )

    if (reachedLimit) {
      setToast(`Máximo ${MAX_CART_QUANTITY} unidades por producto`)
    }
  }, [])

  const handleDecrementItem = useCallback((productId: string) => {
    setCartItems((current) =>
      current.flatMap((item) => {
        if (item.productId !== productId) return [item]
        const nextQuantity = item.quantity - 1
        return nextQuantity > 0 ? [{ ...item, quantity: nextQuantity }] : []
      }),
    )
  }, [])

  const handleRemoveItem = useCallback((productId: string) => {
    setCartItems((current) =>
      current.filter((item) => item.productId !== productId),
    )
  }, [])

  const handleClearCart = useCallback(() => {
    setCartItems([])
  }, [])

  return (
    <div className="min-h-full flex flex-col bg-[linear-gradient(180deg,#fff7e8_0%,#fffaf2_34%,#f6f8fb_100%)]">
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {toast && (
        <div className="fixed left-4 right-4 top-[84px] z-50 mx-auto max-w-[420px] rounded-full bg-brand-navy px-4 py-3 text-center text-[13px] font-bold text-white shadow-[0_14px_30px_rgba(15,46,110,0.22)]">
          {toast}
        </div>
      )}

      <main className="flex-1">
        <div className="mx-auto max-w-[1680px] px-3 pt-5 pb-10 sm:px-4 xl:px-5 2xl:px-6">
          <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_380px] gap-4 xl:gap-5">
            <div className="space-y-4 min-w-0">
              <Hero />
              <ProductGrid
                cartQuantityByProduct={cartQuantityByProduct}
                onSelectProduct={handleAddProduct}
                onDeselectProduct={(product) => handleDecrementItem(product.id)}
              />
              <FeaturesStrip />
            </div>

            <div className="hidden xl:block xl:pt-0">
              <CartSidebar
                cartItems={cartItems}
                shouldIssueInvoice={shouldIssueInvoice}
                onInvoiceChange={setShouldIssueInvoice}
                onIncrement={handleIncrementItem}
                onDecrement={handleDecrementItem}
                onRemove={handleRemoveItem}
                onClear={handleClearCart}
              />
            </div>
          </div>
        </div>
      </main>

      {isCartOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <button
            type="button"
            aria-label="Cerrar carrito"
            className="absolute inset-0 bg-slate-950/45"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[88vh] overflow-auto rounded-t-2xl bg-white p-4 shadow-[0_-18px_42px_rgba(15,46,110,0.18)]">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="h-9 rounded-full bg-slate-100 px-4 text-[12px] font-bold text-slate-600"
              >
                CERRAR
              </button>
            </div>
            <CartSidebar
              cartItems={cartItems}
              shouldIssueInvoice={shouldIssueInvoice}
              onInvoiceChange={setShouldIssueInvoice}
              onIncrement={handleIncrementItem}
              onDecrement={handleDecrementItem}
              onRemove={handleRemoveItem}
              onClear={handleClearCart}
            />
          </div>
        </div>
      )}
    </div>
  )
}
