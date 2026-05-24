import { IconPlus } from './Icons'
import {
  MAX_CART_QUANTITY,
  formatARS,
  type BadgeVariant,
  type Product,
} from '../data/products'

const BADGE_CLASS: Record<BadgeVariant, string> = {
  mayor:    'badge-mayor',
  picante:  'badge-picante',
  clasico:  'badge-clasico',
  suave:    'badge-suave',
  parrilla: 'badge-parrilla',
}

type ProductCardProps = {
  product: Product
  quantityInCart?: number
  onSelect?: (product: Product) => void
}

export default function ProductCard({
  product,
  quantityInCart = 0,
  onSelect,
}: ProductCardProps) {
  const isInCart = quantityInCart > 0
  const isMaxQuantity = quantityInCart >= MAX_CART_QUANTITY
  const handleSelect = () => {
    if (!isMaxQuantity) onSelect?.(product)
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Seleccionar ${product.name}`}
      aria-disabled={isMaxQuantity}
      className="group relative bg-white rounded-lg ring-1 ring-slate-200/70
                 shadow-[0_8px_22px_rgba(15,46,110,0.06)] hover:shadow-cardHover transition-all duration-200
                 hover:-translate-y-0.5 overflow-hidden cursor-pointer min-h-[278px]
                 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy"
      onClick={handleSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          handleSelect()
        }
      }}
    >
      {product.badge && (
        <span className={`badge ${BADGE_CLASS[product.badge.variant] ?? ''}`}>
          {product.badge.label}
        </span>
      )}
      {isInCart && (
        <span className="absolute right-3 top-3 z-10 rounded-full bg-brand-navy px-2.5 py-1 text-[10px] font-extrabold normal-case text-white shadow-sm">
          {quantityInCart} en carrito
        </span>
      )}

      {/* Imagen producto */}
      <div className="relative flex items-center justify-center h-[220px] sm:h-[168px] overflow-hidden bg-[linear-gradient(180deg,#111827_0%,#0b1220_100%)]">
        {product.realPhoto ? (
          <img
            src={product.realPhoto}
            alt={product.name}
            className="h-full w-full object-contain select-none transition-transform duration-200 group-hover:scale-[1.02]"
            draggable="false"
            loading="lazy"
          />
        ) : (
          <>
            <div className="absolute inset-x-5 bottom-3 h-9 rounded-full bg-slate-900/6 blur-xl" />
            <img
              src={product.image}
              alt={product.name}
              className="relative h-[122px] w-auto object-contain select-none transition-transform duration-200 group-hover:scale-[1.04]"
              draggable="false"
              loading="lazy"
            />
          </>
        )}
      </div>

      <div className="px-4 pb-4 pt-3">
        <div className="min-h-[50px]">
          <h3 className="text-[15px] font-bold text-slate-900 leading-tight">
            {product.name}
          </h3>
          <p className="mt-1 flex items-center gap-2 text-[12px] text-slate-500">
            <span>{product.size}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{product.pack}</span>
          </p>
        </div>

        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Precio por caja</p>
            <p className="text-[15px] font-extrabold text-brand-red tracking-tight">
            {formatARS(product.boxPrice)}
            </p>
          </div>
          <button
            type="button"
            aria-label={
              isMaxQuantity
                ? `${product.name} alcanzó el máximo de ${MAX_CART_QUANTITY}`
                : `Agregar ${product.name} al carrito`
            }
            disabled={isMaxQuantity}
            title={isMaxQuantity ? `Máximo ${MAX_CART_QUANTITY} unidades` : undefined}
            onClick={(e) => {
              e.stopPropagation()
              handleSelect()
            }}
            className="w-9 h-9 rounded-full bg-brand-navy text-white
                       hover:bg-brand-navy hover:text-white active:scale-95
                       transition flex items-center justify-center shadow-sm
                       disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
          >
            <IconPlus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </article>
  )
}
