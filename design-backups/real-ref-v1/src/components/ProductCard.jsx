import { IconPlus } from './Icons.jsx'
import { formatARS } from '../data/products.js'

const BADGE_CLASS = {
  mayor:    'badge-mayor',
  picante:  'badge-picante',
  clasico:  'badge-clasico',
  suave:    'badge-suave',
  parrilla: 'badge-parrilla',
}

export default function ProductCard({ product, onSelect }) {
  return (
    <article
      className="group relative bg-white rounded-lg ring-1 ring-slate-200/70
                 shadow-[0_10px_28px_rgba(15,46,110,0.07)] hover:shadow-cardHover transition-all duration-200
                 hover:-translate-y-0.5 overflow-hidden cursor-pointer min-h-[278px]"
      onClick={() => onSelect?.(product)}
    >
      {product.badge && (
        <span className={`badge ${BADGE_CLASS[product.badge.variant] ?? ''}`}>
          {product.badge.label}
        </span>
      )}

      {/* Imagen producto */}
      <div className="relative flex items-center justify-center h-[150px] overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
        {product.realPhoto ? (
          <img
            src={product.realPhoto}
            alt={product.name}
            className="h-full w-full object-cover select-none transition-transform duration-200 group-hover:scale-[1.03]"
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

        <p className="mt-2 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
          {product.note}
        </p>

        <div className="flex items-end justify-between mt-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Precio unitario</p>
            <p className="text-[15px] font-extrabold text-brand-red tracking-tight">
            {formatARS(product.price)}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Ver ${product.name}`}
            onClick={(e) => {
              e.stopPropagation()
              onSelect?.(product)
            }}
            className="w-9 h-9 rounded-full bg-brand-navy text-white
                       hover:bg-brand-navy hover:text-white active:scale-95
                       transition flex items-center justify-center shadow-sm"
          >
            <IconPlus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </article>
  )
}
