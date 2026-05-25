import { IconMinus, IconPlus } from './Icons'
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
  onAdd?: (product: Product) => void
  onRemove?: (product: Product) => void
}

export default function ProductCard({
  product,
  quantityInCart = 0,
  onAdd,
  onRemove,
}: ProductCardProps) {
  const isInCart = quantityInCart > 0
  const isMaxQuantity = quantityInCart >= MAX_CART_QUANTITY
  const handleAdd = () => {
    if (!isMaxQuantity) onAdd?.(product)
  }
  const handleRemove = () => onRemove?.(product)

  return (
    <article
      className={`group relative bg-white rounded-lg ring-1
                 shadow-[0_8px_22px_rgba(15,46,110,0.06)] hover:shadow-cardHover transition-all duration-200
                 hover:-translate-y-0.5 overflow-hidden min-h-[128px]
                 flex
                 focus-within:ring-2 focus-within:ring-brand-navy ${
                   isInCart ? 'ring-2 ring-brand-navy' : 'ring-slate-200/70'
                 }`}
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

      <div className="relative flex h-auto min-h-[128px] w-[34%] min-w-[108px] max-w-[132px] shrink-0 items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#111827_0%,#0b1220_100%)]">
        <img
          src={product.realPhoto || product.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-65 blur-md"
          draggable="false"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-slate-950/10" />
        {product.realPhoto ? (
          <img
            src={product.realPhoto}
            alt={product.name}
            className="relative h-full w-full object-contain select-none transition-transform duration-200 group-hover:scale-[1.02]"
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

      <div className="flex min-w-0 flex-1 flex-col justify-between px-3 py-3 2xl:px-4">
        <div className="min-w-0">
          <h3 className="text-[15px] font-bold leading-tight text-slate-900">
            {product.name}
          </h3>
          <p className="mt-1 text-[15px] font-extrabold leading-tight text-brand-navy">
            {product.size}
          </p>
        </div>

        <p className="my-3 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-slate-500">
          <span>{product.pack}</span>
        </p>

        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Precio por caja</p>
            <p className="text-[16px] font-extrabold tracking-tight text-brand-red">
              {formatARS(product.boxPrice)}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 2xl:gap-2">
            <button
              type="button"
              aria-label={
                isInCart
                  ? `Quitar ${product.name} del carrito`
                  : `${product.name} no está en el carrito`
              }
              disabled={!isInCart}
              onClick={handleRemove}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-navy
                         ring-1 ring-slate-200 shadow-sm transition
                         hover:bg-slate-50 active:scale-95
                         2xl:h-9 2xl:w-9
                         disabled:cursor-not-allowed disabled:opacity-35 disabled:active:scale-100"
            >
              <IconMinus className="h-[18px] w-[18px] 2xl:h-5 2xl:w-5" />
            </button>
            <button
              type="button"
              aria-label={
                isMaxQuantity
                  ? `${product.name} alcanzó el máximo de ${MAX_CART_QUANTITY}`
                  : `Agregar ${product.name} al carrito`
              }
              disabled={isMaxQuantity}
              title={isMaxQuantity ? `Máximo ${MAX_CART_QUANTITY} unidades` : undefined}
              onClick={handleAdd}
              className="h-8 w-8 rounded-full bg-brand-navy text-white
                         hover:bg-brand-navy hover:text-white active:scale-95
                         transition flex items-center justify-center shadow-sm
                         shrink-0
                         2xl:h-9 2xl:w-9
                         disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
            >
              <IconPlus className="h-[18px] w-[18px] 2xl:h-5 2xl:w-5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
