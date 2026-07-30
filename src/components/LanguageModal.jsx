import { useState } from 'react'
import { X, Check, TriangleAlert } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { LANGUAGES } from '../data/translations'

export default function LanguageModal({ onClose }) {
  const { t, language, setLanguage, resetProgress } = useApp()
  const [confirmingReset, setConfirmingReset] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label={t('common.close')}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="card glass relative w-full max-w-sm p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">{t('settings.title')}</h2>
          <button type="button" onClick={onClose} aria-label={t('common.close')} className="rounded-md p-1 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-6">
          <p className="mb-2 text-sm font-semibold text-slate-600">{t('settings.language')}</p>
          <div className="flex flex-col gap-2">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  language === l.code
                    ? 'border-ink bg-ink text-white'
                    : 'border-slate-200 bg-white text-ink hover:border-slate-300'
                }`}
              >
                {l.native}
                {language === l.code && <Check className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="w-full rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              {t('settings.resetProgress')}
            </button>
          ) : (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-red-700">
                <TriangleAlert className="h-4 w-4" />
                <span className="text-sm font-semibold">{t('settings.resetProgress')}</span>
              </div>
              <p className="mb-3 text-xs text-red-700">{t('settings.resetConfirm')}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetProgress()
                    setConfirmingReset(false)
                    onClose()
                  }}
                  className="flex-1 rounded-md bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
                >
                  {t('common.confirm')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
                >
                  {t('common.cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
