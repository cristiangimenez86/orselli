import { IconSearch } from './Icons'
import { CATEGORIES, type CategoryId } from '../data/products'

type SearchAndFiltersProps = {
  search: string
  onSearchChange: (value: string) => void
  category: CategoryId
  onCategoryChange: (id: CategoryId) => void
}

export default function SearchAndFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
}: SearchAndFiltersProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-white/88 p-2.5 shadow-card ring-1 ring-slate-100 backdrop-blur">
      <div className="flex flex-col md:flex-row md:items-center gap-2.5">
        <div className="relative w-full md:w-[310px]">
        <IconSearch className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar productos..."
          className="w-full rounded-full bg-white pl-10 pr-4 py-2.5 text-[13px]
                     ring-1 ring-slate-200 placeholder:text-slate-400
                     focus:ring-2 focus:ring-brand-navy
                     outline-none transition"
          aria-label="Buscar productos"
        />
        </div>

        <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((c) => {
          const isActive = category === c.id
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onCategoryChange(c.id)}
              className={`chip ${isActive ? 'chip-active' : 'chip-idle'}`}
              aria-pressed={isActive}
            >
              <span className={`h-2 w-2 rounded-full ${isActive ? 'bg-white' : c.accent}`} />
              <span>{c.label}</span>
            </button>
          )
        })}
        </div>
      </div>

      <div className="hidden sm:flex items-center justify-between border-t border-slate-100 pt-2.5 text-[12px] text-slate-500">
        <span>Productos seleccionados para comercios y distribuidores.</span>
        <span className="font-semibold text-brand-navy">Mínimo sugerido: ARS $8.000</span>
      </div>
    </div>
  )
}
