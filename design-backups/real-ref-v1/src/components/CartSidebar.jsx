import {
  IconCart,
  IconPlus,
  IconMinus,
  IconTrash,
  IconTruck,
  IconWhatsApp,
  IconBox,
} from './Icons.jsx'
import { PRODUCTS, SAMPLE_CART, formatARS } from '../data/products.js'

// Sidebar visual del carrito. En esta primera versión no hay lógica:
// los botones son mocks que respetan el diseño del mockup.
export default function CartSidebar() {
  const items = SAMPLE_CART.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId)
    return { ...entry, product }
  }).filter((i) => i.product)

  const subtotal = items.reduce(
    (acc, i) => acc + i.product.price * i.quantity,
    0,
  )

  return (
    <aside
      className="bg-white rounded-lg shadow-[0_18px_42px_rgba(15,46,110,0.13)] ring-1 ring-slate-100
                 p-5 xl:sticky xl:top-[92px] flex flex-col"
      aria-label="Resumen de tu carrito"
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-red">
            Pedido mayorista
          </p>
          <h2 className="font-display text-[24px] leading-none text-brand-navy">
            Tu carrito
          </h2>
        </div>
        <div className="relative h-11 w-11 rounded-full bg-brand-navy text-white flex items-center justify-center">
          <IconCart className="w-6 h-6" />
          <span className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full bg-brand-red px-1 text-[11px] font-bold flex items-center justify-center">
            {items.length}
          </span>
        </div>
      </div>

      <div className="mb-4 rounded-lg bg-slate-50 px-3 py-2 text-[12px] leading-relaxed text-slate-600 ring-1 ring-slate-100">
        Revisá cantidades y confirmá disponibilidad antes de cerrar el pedido.
      </div>

      <div className="space-y-3 divide-y divide-slate-100 cart-scroll max-h-[360px] overflow-auto pr-1">
        {items.map(({ product, quantity }, idx) => (
          <div
            key={product.id}
            className={`flex items-start gap-3 ${idx > 0 ? 'pt-3' : ''}`}
          >
            <div className="shrink-0 w-[64px] h-[64px] rounded-lg bg-slate-50 flex items-center justify-center overflow-hidden ring-1 ring-slate-100">
              <img
                src={product.thumb || product.image}
                alt=""
                className="max-h-full w-auto object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-slate-900 truncate">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-slate-400">{product.size} · {product.pack}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Quitar ${product.name}`}
                  className="text-slate-300 hover:text-brand-red transition"
                >
                  <IconTrash className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-1.5 py-1">
                  <button
                    type="button"
                    aria-label="Restar"
                    className="h-5 w-5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-brand-navy transition flex items-center justify-center"
                  >
                    <IconMinus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[16px] text-center text-[13px] font-semibold text-slate-700">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Sumar"
                    className="h-5 w-5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-brand-navy transition flex items-center justify-center"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[13px] font-bold text-slate-800">
                  {formatARS(product.price * quantity)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 mt-4 border-t border-slate-100 space-y-2 text-[13px]">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span>{formatARS(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>Envío</span>
          <span>A calcular</span>
        </div>
      </div>

      <div className="flex justify-between items-baseline mt-4 pt-4 border-t border-slate-100">
        <span className="font-display text-[18px] text-brand-navy">
          Total
        </span>
        <span className="text-[20px] font-extrabold text-brand-red">
          {formatARS(subtotal)}
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <button type="button" className="btn-danger w-full py-3 text-[13px]">
          <IconTruck className="w-4 h-4" />
          FINALIZAR PEDIDO
        </button>
        <button type="button" className="btn-whatsapp w-full">
          <IconWhatsApp className="w-4 h-4" />
          PEDIR POR WHATSAPP
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-brand-yellow/45 bg-[#fff7df]">
        <div className="relative h-24">
          <img
            src="/assets/wholesale-card.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/8 via-transparent to-[#fff7df]/90" />
        </div>
        <div className="flex gap-3 p-3">
          <div className="shrink-0 w-9 h-9 rounded-md bg-brand-yellow/35 text-amber-800 flex items-center justify-center">
            <IconBox className="w-4 h-4" />
          </div>
          <div className="text-[12px] leading-snug text-slate-700">
            <p className="font-extrabold text-slate-900">Venta exclusiva mayorista</p>
            <p className="text-slate-600">Mínimo de compra: ARS $8.000</p>
            <p className="text-slate-600">Envíos a todo el país</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
