import { IconCart, IconUser } from './Icons'

type HeaderProps = {
  cartCount?: number
  onCartClick?: () => void
  onScrollTo?: (id: string) => void
}

export default function Header({
  cartCount = 0,
  onCartClick,
  onScrollTo,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-brand-navy text-white shadow-[0_10px_24px_rgba(9,27,68,0.18)]">
      <div className="mx-auto flex h-[72px] max-w-[1680px] items-center gap-4 px-3 sm:px-4 xl:px-5 2xl:px-6">
        <button
          type="button"
          onClick={() => onScrollTo?.('inicio')}
          className="shrink-0 flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
          aria-label="Ir al inicio"
        >
          <span className="h-[64px] w-[120px] sm:w-[132px] flex items-center justify-center overflow-visible">
            <img
              src="/assets/logo-label-header-clean.png?v=1"
              alt="Orselli Hnos"
              className="block h-[58px] sm:h-[62px] w-auto object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.32)]"
            />
          </span>
          <span className="hidden sm:block leading-tight text-left">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
              Tienda online
            </span>
            <span className="block text-[12px] text-white/75">Fighiera, Santa Fe</span>
          </span>
        </button>

        <div className="flex items-center gap-3 ml-auto">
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
            onClick={onCartClick}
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
