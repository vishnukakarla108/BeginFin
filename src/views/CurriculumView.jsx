import { useState } from 'react'
import { ChevronDown, CircleCheck, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { curriculum } from '../data/curriculum'
import ModuleIcon from '../components/IconMap'

export default function CurriculumView() {
  const { t, navigate, completedModules } = useApp()
  const [openId, setOpenId] = useState(curriculum[0]?.id ?? null)

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-14">
      <button
        type="button"
        onClick={() => navigate('dashboard')}
        className="btn-ghost mb-6 -ml-4"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('curriculum.backToDashboard')}
      </button>

      <h1 className="text-3xl font-bold tracking-tight text-ink">{t('curriculum.title')}</h1>
      <p className="mt-2 text-slate-600">{t('curriculum.subtitle')}</p>

      <div className="mt-8 flex flex-col gap-3">
        {curriculum.map((mod, index) => {
          const isOpen = openId === mod.id
          const isComplete = Boolean(completedModules[mod.id])

          return (
            <div key={mod.id} className={`card overflow-hidden transition-colors ${isOpen ? 'border-periwinkle-200' : ''}`}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : mod.id)}
                className="flex w-full items-center gap-4 p-5 text-left"
                aria-expanded={isOpen}
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-periwinkle-50">
                  <ModuleIcon name={mod.icon} className="h-5 w-5 text-periwinkle-700" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-periwinkle-500">
                    {t('dashboard.moduleLabel')} {index + 1}
                  </p>
                  <h3 className="text-base font-semibold text-ink">{mod.title}</h3>
                </div>
                {isComplete && <CircleCheck className="h-5 w-5 flex-shrink-0 text-periwinkle-600" />}
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-periwinkle-600' : ''}`}
                />
              </button>

              {isOpen && (
                <div className="animate-fade-up border-t border-ink/[0.06] px-5 pb-5 pt-4">
                  <p className="mb-4 text-sm leading-relaxed text-slate-600">{mod.description}</p>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {t('curriculum.subtopics')}
                  </p>
                  <ul className="mb-4 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                    {mod.subtopics.map((sub) => (
                      <li key={sub} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-periwinkle-400" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => navigate('module', mod.id)}
                    className="btn-secondary"
                  >
                    {isComplete ? t('dashboard.reviewModule') : t('dashboard.startModule')}
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
