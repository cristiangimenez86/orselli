export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden rounded-lg bg-brand-navy text-white shadow-[0_20px_46px_rgba(15,46,110,0.18)] min-h-[470px] sm:min-h-[372px]"
    >
      <img
        src="/assets/hero-real-products-ai.png?v=1"
        alt=""
        className="absolute inset-x-0 bottom-0 h-[235px] w-full object-cover object-[76%_center] sm:inset-y-0 sm:right-[-56px] sm:left-auto sm:h-full sm:w-[calc(100%+56px)] sm:object-center"
        draggable="false"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,43,0.98)_0%,rgba(7,27,73,0.94)_52%,rgba(7,27,73,0.42)_78%,rgba(7,27,73,0.08)_100%)] sm:bg-[linear-gradient(90deg,rgba(4,16,43,0.98)_0%,rgba(7,27,73,0.92)_43%,rgba(7,27,73,0.32)_68%,rgba(7,27,73,0.02)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/32 to-transparent" />

      <div className="relative z-10 max-w-[585px] px-5 pb-[220px] pt-8 sm:px-9 sm:py-11">
        <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-brand-yellow text-brand-navy px-4 py-2 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-wide shadow-sm">
          <span className="h-2 w-2 rounded-full bg-brand-red" />
          40 años poniéndole sabor a tus comidas
        </div>

        <div className="mt-5 sm:mt-6">
          <p className="text-[12px] sm:text-[14px] font-extrabold uppercase tracking-[0.22em] text-white/72">
            Tienda mayorista online
          </p>
          <h1 className="mt-2 font-display text-[46px] sm:text-[68px] lg:text-[78px] leading-[0.92] uppercase text-white">
            Orselli<br className="sm:hidden" /> Hnos
          </h1>
          <p className="mt-4 sm:mt-5 max-w-[540px] text-[16px] sm:text-[18px] leading-relaxed text-white/88">
            Salsas, ajíes y encurtidos tradicionales de Fighiera para comercios, distribuidores y mayoristas.
          </p>
        </div>

      </div>
    </section>
  )
}
