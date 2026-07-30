import { useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CircleCheck,
  Sparkles,
  Clock,
  GraduationCap,
  DollarSign,
  PiggyBank,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { partners } from '../data/partners'

const VALUE_ICONS = [BookOpen, GraduationCap, Clock, Sparkles]
const FLOATERS = [
  { Icon: DollarSign, className: 'left-[8%] top-[18%] animate-blob' },
  { Icon: PiggyBank, className: 'right-[10%] top-[24%] animate-blob-slow' },
  { Icon: TrendingUp, className: 'left-[14%] bottom-[16%] animate-blob-slow' },
  { Icon: ShieldCheck, className: 'right-[6%] bottom-[20%] animate-blob' },
]

const LOGO_URL = 'https://i.postimg.cc/qvTKKNQJ/New-Begin-Fin-Logo(White-BG).png'

export default function Welcome() {
  const { t, navigate } = useApp()
  const valueProps = t('welcome.valueProps')
  const stats = t('welcome.stats')

  const heroRef = useRef(null)
  const [spot, setSpot] = useState({ x: 50, y: 30 })

  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative isolate overflow-hidden bg-ink"
      >
        {/* cursor-following spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-[background] duration-300 ease-out"
          style={{
            background: `radial-gradient(680px circle at ${spot.x}% ${spot.y}%, rgba(110,99,242,0.35), transparent 55%)`,
          }}
        />
        {/* animated gradient blobs */}
        <div className="blob pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-periwinkle-500 animate-blob" />
        <div className="blob pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-periwinkle-400 animate-blob-slow" />
        <div className="blob pointer-events-none absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-periwinkle-700 animate-blob" />

        {/* floating decorative icons (hidden on small screens) */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {FLOATERS.map(({ Icon, className }, i) => (
            <div
              key={i}
              className={`absolute flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] shadow-lg backdrop-blur-sm ${className}`}
            >
              <Icon className="h-6 w-6 text-periwinkle-200" strokeWidth={1.75} />
            </div>
          ))}
        </div>

        <div className="relative mx-auto max-w-content px-4 pb-20 pt-20 text-center sm:px-6 sm:pb-28 sm:pt-28">
          <div className="mx-auto mb-6 flex items-center justify-center gap-2 animate-fade-up">
            <img src={LOGO_URL} alt="" className="h-14 w-14 rounded-2xl object-contain ring-1 ring-white/20" />
          </div>
          <p
            className="mx-auto mb-5 inline-flex items-center gap-1.5 rounded-full border border-periwinkle-400/30 bg-periwinkle-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-periwinkle-200 animate-fade-up"
            style={{ animationDelay: '80ms' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t('welcome.eyebrow')}
          </p>
          <h1
            className="gradient-text mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl animate-fade-up"
            style={{
              animationDelay: '140ms',
              backgroundImage: 'linear-gradient(100deg, #ffffff 0%, #d2d0fe 45%, #9086f9 80%, #6e63f2 100%)',
            }}
          >
            {t('welcome.heroTitle')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 animate-fade-up" style={{ animationDelay: '200ms' }}>
            {t('welcome.heroSubtitle')}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up" style={{ animationDelay: '260ms' }}>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-[0_8px_30px_-8px_rgba(110,99,242,0.9)] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
            >
              {t('welcome.ctaPrimary')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => navigate('curriculum')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-periwinkle-300 hover:bg-white/10 sm:w-auto"
            >
              {t('welcome.ctaSecondary')}
            </button>
          </div>

          {/* stat chips */}
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4 animate-fade-up" style={{ animationDelay: '320ms' }}>
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 backdrop-blur-sm">
                <p className="gradient-text text-2xl font-extrabold" style={{ backgroundImage: 'linear-gradient(100deg,#ffffff,#b3affd)' }}>
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* bottom fade into canvas */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-canvas" />
      </section>

      {/* Partner marquee strip */}
      <section className="relative border-b border-ink/[0.06] bg-white py-10">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
          {t('welcome.trustedBy')}
        </p>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
          <div className="flex w-max animate-marquee items-center gap-16 hover:[animation-play-state:paused]">
            {[...partners, ...partners].map((p, i) => (
              <img
                key={`${p.name}-${i}`}
                src={p.logo}
                alt={p.name}
                title={p.name}
                className="h-9 max-w-[150px] flex-shrink-0 object-contain opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0 sm:h-11"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-ink">
          {t('welcome.valuePropsTitle')}
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {valueProps.map((vp, i) => {
            const Icon = VALUE_ICONS[i % VALUE_ICONS.length]
            return (
              <div
                key={vp.title}
                className="card group relative overflow-hidden p-6 transition-all duration-200 hover:-translate-y-1 hover:border-periwinkle-200 hover:shadow-[0_16px_40px_-16px_rgba(110,99,242,0.4)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-periwinkle-500 to-periwinkle-300 transition-transform duration-300 group-hover:scale-x-100" />
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-periwinkle-50 transition-colors group-hover:bg-periwinkle-100">
                  <Icon className="h-5 w-5 text-periwinkle-700" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-ink">{vp.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{vp.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative overflow-hidden bg-ink">
        <div className="blob pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-periwinkle-600 animate-blob-slow" />
        <div className="relative mx-auto flex max-w-content flex-col items-center gap-6 px-4 py-20 text-center sm:px-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
            <CircleCheck className="h-7 w-7 text-periwinkle-300" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{t('welcome.footerCta')}</h2>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-[0_8px_30px_-8px_rgba(110,99,242,0.9)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            {t('welcome.footerCtaButton')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  )
}
