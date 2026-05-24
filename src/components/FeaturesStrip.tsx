import type { ComponentType, SVGProps } from 'react'
import { IconMedal, IconLeaf, IconJar, IconTruck } from './Icons'

type Feature = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  desc: string
  iconBg: string
  iconColor: string
}

const FEATURES: Feature[] = [
  {
    Icon: IconMedal,
    title: '40 AÑOS DE TRAYECTORIA',
    desc: 'Elaboramos productos de calidad\ndesde Fighiera para todo el país.',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    Icon: IconLeaf,
    title: 'INGREDIENTES SELECCIONADOS',
    desc: 'Usamos materias primas frescas\ny recetas tradicionales.',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    Icon: IconJar,
    title: 'SABOR QUE ACOMPAÑA',
    desc: 'Ideales para realzar tus comidas\ntodos los días.',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-700',
  },
  {
    Icon: IconTruck,
    title: 'ENVÍOS REGIONALES',
    desc: 'Logística segura y entregas\nrápidas para mayoristas.',
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
  },
]

export default function FeaturesStrip() {
  return (
    <section className="bg-white rounded-lg shadow-card ring-1 ring-slate-100 px-5 sm:px-6 py-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map(({ Icon, title, desc, iconBg, iconColor }) => (
          <div key={title} className="flex items-start gap-3">
            <div
              className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center ${iconBg} ${iconColor}`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <div className="pt-0.5 min-w-0">
              <p className="font-extrabold text-brand-navy text-[11px] tracking-wide">
                {title}
              </p>
              <p className="text-[11px] text-slate-500 leading-[1.35] whitespace-pre-line mt-1">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
