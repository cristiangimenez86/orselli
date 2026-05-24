import { IconCart, IconUser, IconBox, IconTruck, IconChevronDown } from './Icons.jsx'

const NAV_ITEMS = [
  { id: 'inicio',     label: 'Inicio',     active: true },
  { id: 'productos',  label: 'Productos',  hasDropdown: true },
  { id: 'nosotros',   label: 'Nosotros' },
  { id: 'mayoristas', label: 'Mayoristas' },
  { id: 'contacto',   label: 'Contacto' },
]

export default function Header({ cartCount = 0, onScrollTo }) {
  return (
    <header className="sticky top-0 z-30 bg-brand-navy text-white shadow-[0_10px_24px_rgba(9,27,68,0.18)]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-5 xl:px-8 flex items-center gap-4 h-[72px]">
        <button
          type="button"
          onClick={() => onScrollTo?.('inicio')}
          className="shrink-0 flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
          aria-label="Ir al inicio"
        >
          <span className="h-[58px] w-[128px] rounded-md bg-white/95 shadow-sm flex items-center justify-center overflow-hidden">
            <img
              src="/assets/logo.png"
              alt="Orselli Hnos"
              className="block h-[54px] w-auto object-contain"
            />
          </span>
          <span className="hidden sm:block leading-tight text-left">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
              Tienda online
            </span>
            <span className="block text-[12px] text-white/75">Fighiera, Santa Fe</span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                onScrollTo?.(item.id)
              }}
              className={`nav-link ${item.active ? 'nav-link-active' : ''}`}
            >
              <span className="inline-flex items-center gap-1">
                {item.label}
                {item.hasDropdown && (
                  <IconChevronDown className="w-3.5 h-3.5" />
                )}
              </span>
            </a>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-2.5">
          <button type="button" className="btn-primary">
            <IconBox className="w-4 h-4" />
            Salsas y encurtidos
          </button>
          <button type="button" className="btn-danger">
            <IconTruck className="w-4 h-4" />
            Venta mayorista
          </button>
        </div>

        <div className="flex items-center gap-3 ml-auto xl:ml-0">
          <button
            type="button"
            aria-label="Mi cuenta"
            className="h-10 w-10 rounded-full bg-white/8 text-white/90 hover:bg-white/14 hover:text-white transition flex items-center justify-center"
          >
            <IconUser className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Carrito"
            className="relative h-10 w-10 rounded-full bg-white/8 text-white/90 hover:bg-white/14 hover:text-white transition flex items-center justify-center"
          >
            <IconCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1
                           rounded-full bg-brand-red text-white text-[11px]
                           font-bold flex items-center justify-center
                           ring-2 ring-brand-navy"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
