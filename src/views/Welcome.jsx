import { ArrowRight, BookOpen, CircleCheck, Sparkles, Clock, GraduationCap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { partners } from '../data/partners'

const VALUE_ICONS = [BookOpen, GraduationCap, Clock, Sparkles]

const LOGO_URL = 'https://i.postimg.cc/qvTKKNQJ/New-Begin-Fin-Logo(White-BG).png'

export default function Welcome() {
  const { t, navigate } = useApp()
  const valueProps = t('welcome.valueProps')

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-content px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24">
        <div className="mx-auto mb-6 flex items-center justify-center gap-2">
          <img src={LOGO_URL} alt="" className="h-14 w-14 rounded-xl object-contain" />
        </div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
          {t('welcome.eyebrow')}
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl md:text-6xl">
          {t('welcome.heroTitle')}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          {t('welcome.heroSubtitle')}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => navigate('dashboard')} className="btn-primary w-full sm:w-auto">
            {t('welcome.ctaPrimary')}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => navigate('curriculum')} className="btn-secondary w-full sm:w-auto">
            {t('welcome.ctaSecondary')}
          </button>
        </div>
      </section>

      {/* Partner strip */}
      <section className="border-y border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-content px-4 sm:px-6">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            {t('welcome.trustedBy')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 grayscale">
            {partners.map((p) => (
              <img
                key={p.name}
                src={p.logo}
                alt={p.name}
                title={p.name}
                className="h-8 max-w-[140px] object-contain opacity-70 transition-opacity hover:opacity-100 sm:h-10"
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
              <div key={vp.title} className="card p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100">
                  <Icon className="h-5 w-5 text-ink" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-ink">{vp.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{vp.body}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-content flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
          <CircleCheck className="h-10 w-10 text-ink" strokeWidth={1.5} />
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t('welcome.footerCta')}</h2>
          <button type="button" onClick={() => navigate('dashboard')} className="btn-primary">
            {t('welcome.footerCtaButton')}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  )
}
