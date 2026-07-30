import { Lock, Printer, ArrowLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'

const SEAL_URL =
  'https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/d5/ad/2e/d5ad2e48-4baf-9c14-d733-06794d714be7/619c76a4-ec95-4632-8c0d-b0154435db4a_cover_image.png'
const LOGO_URL = 'https://i.postimg.cc/qvTKKNQJ/New-Begin-Fin-Logo(White-BG).png'

export default function Certificate() {
  const { t, navigate, allComplete, completedCount, totalModules, certificateName, setCertificateName } = useApp()

  const today = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })

  if (!allComplete) {
    const remaining = totalModules - completedCount
    return (
      <div className="mx-auto max-w-content px-4 py-14 text-center sm:px-6">
        <button type="button" onClick={() => navigate('dashboard')} className="btn-ghost mx-auto mb-8 w-fit">
          <ArrowLeft className="h-4 w-4" />
          {t('certificate.backToDashboard')}
        </button>
        <div className="card mx-auto max-w-md p-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-periwinkle-50">
            <Lock className="h-8 w-8 text-periwinkle-500" strokeWidth={1.5} />
          </div>
          <h1 className="mb-2 text-xl font-bold text-ink">{t('certificate.title')}</h1>
          <p className="text-slate-600">{t('certificate.locked')}</p>
          <p className="gradient-text mt-4 text-3xl font-extrabold">
            {remaining} <span className="text-base font-medium text-slate-500">{t('certificate.lockedProgress')}</span>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-14">
      <div className="no-print mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <button type="button" onClick={() => navigate('dashboard')} className="btn-ghost -ml-4">
          <ArrowLeft className="h-4 w-4" />
          {t('certificate.backToDashboard')}
        </button>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="cert-name">
            {t('certificate.enterName')}
          </label>
          <input
            id="cert-name"
            type="text"
            value={certificateName}
            onChange={(e) => setCertificateName(e.target.value)}
            placeholder={t('certificate.namePlaceholder')}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-periwinkle-500 focus:outline-none focus:ring-2 focus:ring-periwinkle-100 sm:w-64"
          />
          <button type="button" onClick={() => window.print()} className="btn-primary whitespace-nowrap">
            <Printer className="h-4 w-4" />
            {t('certificate.print')}
          </button>
        </div>
      </div>

      <div className="print-container relative mx-auto max-w-3xl overflow-hidden border-8 border-double border-periwinkle-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(110,99,242,0.35)] sm:p-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-periwinkle-300 via-periwinkle-500 to-ink" />
        <div className="flex flex-col items-center text-center">
          <img src={LOGO_URL} alt="BeginFin" className="mb-6 h-14 w-14 object-contain" />
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.3em] text-periwinkle-600">{t('appName')}</p>
          <h1 className="gradient-text mb-8 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            {t('certificate.title')}
          </h1>

          <p className="text-sm uppercase tracking-widest text-slate-500">{t('certificate.presentedTo')}</p>
          <p className="my-4 border-b-2 border-periwinkle-300 pb-2 font-serif text-3xl font-bold text-ink sm:text-4xl">
            {certificateName || ' '.repeat(20)}
          </p>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {t('certificate.completedText')}
          </p>

          <div className="mt-10 flex w-full max-w-md items-center justify-between gap-6">
            <div className="flex-1 border-t border-periwinkle-300 pt-2 text-center">
              <p className="text-sm font-semibold text-ink">{today}</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">{t('certificate.dateLabel')}</p>
            </div>
            <img src={SEAL_URL} alt="" className="h-16 w-16 object-contain" />
            <div className="flex-1 border-t border-periwinkle-300 pt-2 text-center">
              <p className="text-sm font-semibold text-ink">{t('appName')}</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">{t('certificate.signatureLabel')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
