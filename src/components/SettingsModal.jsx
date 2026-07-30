import { useState } from 'react'
import { X, TriangleAlert } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function SettingsModal({ onClose }) {
  const { t, resetProgress } = useApp()
  const [confirmingReset, setConfirmingReset] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label={t('common.close')}
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="card glass relative w-full max-w-sm p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">{t('settings.title')}</h2>
          <button type="button" onClick={onClose} aria-label={t('common.close')} className="rounded-md p-1 text-slate-500 hover:bg-periwinkle-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="w-full rounded-xl border-2 border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            {t('settings.resetProgress')}
          </button>
        ) : (
          <div className="rounded-xl border-2 border-red-200 bg-red-50 p-4">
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
                className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                {t('common.confirm')}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-ink hover:bg-slate-50"
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
