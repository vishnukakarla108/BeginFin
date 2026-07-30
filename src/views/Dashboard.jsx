import { CircleCheck, Circle, PlayCircle, Award, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { curriculum } from '../data/curriculum'
import { getModuleContent } from '../data/curriculum'
import ModuleIcon from '../components/IconMap'

export default function Dashboard() {
  const { t, language, navigate, completedModules, completedCount, totalModules, allComplete } = useApp()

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
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-ink transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {allComplete && (
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-lg bg-slate-50 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Award className="h-5 w-5" />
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
          const content = getModuleContent(mod, language)
          const progress = completedModules[mod.id]
          const isComplete = Boolean(progress)

          let buttonLabel = t('dashboard.startModule')
          if (isComplete) buttonLabel = t('dashboard.reviewModule')

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => navigate('module', mod.id)}
              className="card group flex flex-col p-6 text-left transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100">
                  <ModuleIcon name={mod.icon} className="h-5 w-5 text-ink" />
                </div>
                {isComplete ? (
                  <CircleCheck className="h-5 w-5 text-emerald-600" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300" />
                )}
              </div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {t('dashboard.moduleLabel')} {index + 1}/{totalModules}
              </p>
              <h3 className="mb-2 text-base font-semibold text-ink">{content.title}</h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">{content.description}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:underline">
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
