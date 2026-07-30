import { CircleCheck, Circle, PlayCircle, Award, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { curriculum } from '../data/curriculum'
import ModuleIcon from '../components/IconMap'

export default function Dashboard() {
  const { t, navigate, completedModules, completedCount, totalModules, allComplete } = useApp()

  const progressPct = Math.round((completedCount / totalModules) * 100)

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold tracking-tight text-ink">{t('dashboard.title')}</h1>
      <p className="mt-2 text-slate-600">{t('dashboard.subtitle')}</p>

      <div className="card mt-8 p-6">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold text-ink">
          <span>{t('dashboard.progressLabel')}</span>
          <span>
            {completedCount} {t('dashboard.of')} {totalModules}
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-periwinkle-50">
          <div
            className="shimmer-bar h-full rounded-full transition-all duration-500 animate-shimmer"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {allComplete && (
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl bg-periwinkle-50 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Award className="h-5 w-5 text-periwinkle-600" />
              {t('dashboard.certificateReady')}
            </div>
            <button type="button" onClick={() => navigate('certificate')} className="btn-primary">
              {t('dashboard.viewCertificate')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {curriculum.map((mod, index) => {
          const isComplete = Boolean(completedModules[mod.id])

          let buttonLabel = t('dashboard.startModule')
          if (isComplete) buttonLabel = t('dashboard.reviewModule')

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => navigate('module', mod.id)}
              className="card group flex flex-col p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-periwinkle-200 hover:shadow-[0_12px_32px_-12px_rgba(110,99,242,0.35)]"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-periwinkle-50 transition-colors group-hover:bg-periwinkle-100">
                  <ModuleIcon name={mod.icon} className="h-5 w-5 text-periwinkle-700" />
                </div>
                {isComplete ? (
                  <CircleCheck className="h-5 w-5 text-periwinkle-600" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300" />
                )}
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-periwinkle-500">
                {t('dashboard.moduleLabel')} {index + 1}/{totalModules}
              </p>
              <h3 className="mb-2 text-base font-semibold text-ink">{mod.title}</h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">{mod.description}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-periwinkle-700">
                <PlayCircle className="h-4 w-4" />
                {buttonLabel}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
