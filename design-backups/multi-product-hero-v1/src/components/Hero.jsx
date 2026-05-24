export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden rounded-lg bg-brand-navy text-white shadow-[0_24px_60px_rgba(15,46,110,0.22)] min-h-[372px]"
    >
      <img
        src="/assets/hero-composed-real.png"
        alt=""
        className="absolute inset-y-0 right-[-330px] h-full w-[calc(100%+330px)] object-cover object-center md:right-[-56px] md:w-[calc(100%+56px)]"
        draggable="false"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,16,43,0.98)_0%,rgba(7,27,73,0.92)_43%,rgba(7,27,73,0.32)_68%,rgba(7,27,73,0.02)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/32 to-transparent" />

      <div className="relative z-10 max-w-[585px] px-5 sm:px-9 py-8 sm:py-11">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-yellow text-brand-navy px-4 py-2 text-[12px] font-extrabold uppercase tracking-wide shadow-sm">
          <span className="h-2 w-2 rounded-full bg-brand-red" />
          40 años poniéndole sabor a tus comidas
        </div>

        <div className="mt-6">
          <p className="text-[13px] sm:text-[14px] font-extrabold uppercase tracking-[0.22em] text-white/72">
            Tienda mayorista online
          </p>
          <h1 className="mt-2 font-display text-[48px] sm:text-[68px] lg:text-[78px] leading-[0.92] uppercase text-white">
            Orselli<br className="sm:hidden" /> Hnos
          </h1>
          <p className="mt-5 max-w-[540px] text-[16px] sm:text-[18px] leading-relaxed text-white/88">
            Salsas, ajíes y encurtidos tradicionales de Fighiera para comercios, distribuidores y mayoristas.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <span className="rounded-full bg-white/12 px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide ring-1 ring-white/22 backdrop-blur">
            Venta mayorista
          </span>
          <span className="rounded-full bg-white/12 px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide ring-1 ring-white/22 backdrop-blur">
            Envíos a todo el país
          </span>
          <span className="rounded-full bg-white/12 px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide ring-1 ring-white/22 backdrop-blur">
            Catálogo por caja
          </span>
        </div>
      </div>
    </section>
  )
}
