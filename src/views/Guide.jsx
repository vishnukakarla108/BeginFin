import { ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Guide() {
  const { t, navigate } = useApp()
  const steps = t('guide.steps')

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-14">
      <button type="button" onClick={() => navigate('dashboard')} className="btn-ghost mb-6 -ml-4">
        <ArrowLeft className="h-4 w-4" />
        {t('dashboard.title')}
      </button>

      <h1 className="text-3xl font-bold tracking-tight text-ink">{t('guide.title')}</h1>
      <p className="mt-2 text-slate-600">{t('guide.subtitle')}</p>

      <div className="mt-8 space-y-4">
        {steps.map((step, i) => (
          <div key={step.title} className="card group flex gap-4 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-periwinkle-200 hover:shadow-[0_12px_32px_-16px_rgba(110,99,242,0.35)]">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-periwinkle-50 text-sm font-bold text-periwinkle-700">
              {i + 1}
            </div>
            <div>
              <h2 className="mb-2 text-base font-semibold text-ink">{step.title.replace(/^\d+\.\s*/, '')}</h2>
              <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
