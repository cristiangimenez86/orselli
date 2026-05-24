import { useState, useMemo } from 'react'
import ProductCard from './ProductCard.jsx'
import SearchAndFilters from './SearchAndFilters.jsx'
import { PRODUCTS } from '../data/products.js'
import { IconChevronDown } from './Icons.jsx'

const INITIAL_VISIBLE = 8

export default function ProductGrid({ onSelectProduct }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('todos')
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'todos' || p.category === category
      const matchSearch = !q || p.name.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [search, category])

  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE)

  return (
    <section id="productos" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-brand-red">
            Catálogo mayorista
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] leading-tight text-brand-navy">
            Productos para comercios
          </h2>
        </div>
        <p className="max-w-[360px] text-sm leading-relaxed text-slate-500">
          Armá un pedido mayorista con atención comercial y envío coordinado.
        </p>
      </div>

      <SearchAndFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={(id) => {
          setCategory(id)
          setShowAll(false)
        }}
      />

      {visible.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-[14px] shadow-card">
          <p className="text-slate-500 text-sm">
            No encontramos productos para tu búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}

      {filtered.length >= INITIAL_VISIBLE && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full bg-white
                       px-5 py-2 text-[12px] font-bold text-slate-600
                       ring-1 ring-slate-200 shadow-sm hover:shadow
                       hover:bg-slate-50 transition tracking-wide"
          >
            {showAll ? 'MOSTRAR MENOS' : 'VER TODOS LOS PRODUCTOS'}
            <IconChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                showAll ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      )}
    </section>
  )
}
