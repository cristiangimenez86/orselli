import {
  IconCart,
  IconPlus,
  IconMinus,
  IconTrash,
  IconWhatsApp,
} from './Icons'
import {
  MAX_CART_QUANTITY,
  PRODUCTS,
  formatARS,
  type CartItem,
  type Product,
} from '../data/products'

const IVA_RATE = 0.21

export default function CartSidebar({
  cartItems = [],
  shouldIssueInvoice = false,
  onInvoiceChange,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: CartSidebarProps) {
  const items = cartItems.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId)
    return { ...entry, product }
  }).filter((item): item is CartLineItem => Boolean(item.product))

  const subtotal = items.reduce(
    (acc, i) => acc + i.product.boxPrice * i.quantity,
    0,
  )
  const iva = subtotal * IVA_RATE
  const total = subtotal + iva
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)
  const orderLines = items.map(({ product, quantity }) => {
    const lineTotal = product.boxPrice * quantity
    return `- ${quantity} x ${product.name} ${product.size} (${product.pack}) - ${formatARS(lineTotal)}`
  })
  const whatsappMessage = [
    'Hola Mauro, este es el pedido:',
    '',
    ...orderLines,
    `Subtotal: ${formatARS(subtotal)}`,
    `IVA 21%: ${formatARS(iva)}`,
    `Total: ${formatARS(total)}`,
    `Emitir factura: ${shouldIssueInvoice ? 'Si' : 'No'}`,
    'Gracias.',
  ].join('\n')
  const whatsappHref = `https://wa.me/5493402525880?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <aside
      className="bg-white rounded-lg shadow-[0_18px_42px_rgba(15,46,110,0.13)] ring-1 ring-slate-100
                 p-5 xl:sticky xl:top-[92px] xl:h-[calc(100vh-112px)] flex flex-col"
      aria-label="Resumen de tu carrito"
    >
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-red">
            Pedido mayorista
          </p>
          <h2 className="font-display text-[24px] leading-none text-brand-navy">
            Tu carrito
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-bold text-slate-400 transition hover:bg-red-50 hover:text-brand-red disabled:pointer-events-none disabled:opacity-35"
          >
            <IconTrash className="h-3.5 w-3.5" />
            Vaciar
          </button>
          <div className="relative h-11 w-11 rounded-full bg-brand-navy text-white flex items-center justify-center">
            <IconCart className="w-6 h-6" />
            <span className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full bg-brand-red px-1 text-[11px] font-bold flex items-center justify-center">
              {itemCount}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 divide-y divide-slate-100 cart-scroll max-h-[360px] xl:max-h-none xl:flex-1 xl:min-h-0 overflow-auto pr-1">
        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center">
            <p className="text-[13px] font-bold text-slate-700">
              Tu carrito está vacío
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-500">
              Agregá productos desde el catálogo para armar tu pedido.
            </p>
          </div>
        ) : items.map(({ product, quantity }, idx) => {
          const isMaxQuantity = quantity >= MAX_CART_QUANTITY

          return (
          <div
            key={product.id}
            className={`flex items-start gap-3 ${idx > 0 ? 'pt-3' : ''}`}
          >
            <div className="shrink-0 w-[64px] h-[64px] rounded-lg bg-slate-50 flex items-center justify-center overflow-hidden ring-1 ring-slate-100">
              <img
                src={product.realPhoto || product.thumb || product.image}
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
                  onClick={() => onRemove?.(product.id)}
                  className="text-slate-300 hover:text-brand-red transition"
                >
                  <IconTrash className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-1.5 py-1">
                  <button
                    type="button"
                    aria-label={`Restar ${product.name}`}
                    onClick={() => onDecrement?.(product.id)}
                    className="h-5 w-5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-brand-navy transition flex items-center justify-center"
                  >
                    <IconMinus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[16px] text-center text-[13px] font-semibold text-slate-700">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Sumar ${product.name}`}
                    disabled={isMaxQuantity}
                    onClick={() => onIncrement?.(product.id)}
                    className="h-5 w-5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-brand-navy transition flex items-center justify-center disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-slate-500"
                  >
                    <IconPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[13px] font-bold text-slate-800">
                  {formatARS(product.boxPrice * quantity)}
                </p>
              </div>
            </div>
          </div>
          )
        })}
      </div>

      <div className="pt-4 mt-4 border-t border-slate-100 space-y-2 text-[13px]">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span>{formatARS(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>IVA 21%</span>
          <span>{formatARS(iva)}</span>
        </div>
      </div>

      <div className="flex justify-between items-baseline mt-4 pt-4 border-t border-slate-100">
        <span className="font-display text-[18px] text-brand-navy">
          Total
        </span>
        <span className="text-[20px] font-extrabold text-brand-red">
          {formatARS(total)}
        </span>
      </div>

      <label className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
        <span className="text-[13px] font-bold text-slate-700">
          Emitir factura
        </span>
        <input
          type="checkbox"
          checked={shouldIssueInvoice}
          onChange={(event) => onInvoiceChange?.(event.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="relative h-6 w-11 shrink-0 rounded-full bg-slate-300 transition-colors peer-checked:bg-brand-green
                     after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm
                     after:transition-transform peer-checked:after:translate-x-5"
        />
      </label>

      <div className="mt-4">
        <a
          href={items.length > 0 ? whatsappHref : undefined}
          aria-disabled={items.length === 0}
          onClick={(event) => {
            if (items.length === 0) event.preventDefault()
          }}
          className={`btn-whatsapp w-full ${items.length === 0 ? 'pointer-events-none opacity-50' : ''}`}
        >
          <IconWhatsApp className="w-4 h-4" />
          PEDIR POR WHATSAPP
        </a>
      </div>

    </aside>
  )
}

type CartSidebarProps = {
  cartItems?: CartItem[]
  shouldIssueInvoice?: boolean
  onInvoiceChange?: (shouldIssueInvoice: boolean) => void
  onIncrement?: (productId: string) => void
  onDecrement?: (productId: string) => void
  onRemove?: (productId: string) => void
  onClear?: () => void
}

type CartLineItem = CartItem & {
  product: Product
}
