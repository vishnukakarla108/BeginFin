import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Legal() {
  const { t, navigate, activeModuleId } = useApp()
  const [tab, setTab] = useState(activeModuleId === 'terms' ? 'terms' : 'privacy')

  useEffect(() => {
    if (activeModuleId === 'terms' || activeModuleId === 'privacy') {
      setTab(activeModuleId)
    }
  }, [activeModuleId])

  const sections = tab === 'privacy' ? t('legal.privacySections') : t('legal.termsSections')
  const title = tab === 'privacy' ? t('legal.privacyTitle') : t('legal.termsTitle')

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-14">
      <button type="button" onClick={() => navigate('dashboard')} className="btn-ghost mb-6 -ml-4">
        <ArrowLeft className="h-4 w-4" />
        {t('dashboard.title')}
      </button>

      <div className="mb-8 flex gap-2">
        <button
          type="button"
          onClick={() => setTab('privacy')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            tab === 'privacy' ? 'bg-ink text-white' : 'bg-periwinkle-50 text-slate-600 hover:bg-periwinkle-100'
          }`}
        >
          {t('legal.privacyTitle')}
        </button>
        <button
          type="button"
          onClick={() => setTab('terms')}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            tab === 'terms' ? 'bg-ink text-white' : 'bg-periwinkle-50 text-slate-600 hover:bg-periwinkle-100'
          }`}
        >
          {t('legal.termsTitle')}
        </button>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-ink">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">
        {t('legal.lastUpdated')}: {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <div className="mt-8 space-y-6">
        {sections.map((section) => (
          <div key={section.heading}>
            <h2 className="mb-2 text-base font-semibold text-ink">{section.heading}</h2>
            <p className="text-sm leading-relaxed text-slate-600">{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
