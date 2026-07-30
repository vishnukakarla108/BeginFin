import { useApp } from '../context/AppContext'

export default function Footer() {
  const { t, navigate } = useApp()
  const year = new Date().getFullYear()

  return (
    <footer className="no-print border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-content px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {year} {t('appName')}. {t('footer.rights')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <button type="button" onClick={() => navigate('guide')} className="text-slate-500 hover:text-ink">
              {t('footer.guide')}
            </button>
            <button type="button" onClick={() => navigate('legal', 'privacy')} className="text-slate-500 hover:text-ink">
              {t('footer.privacy')}
            </button>
            <button type="button" onClick={() => navigate('legal', 'terms')} className="text-slate-500 hover:text-ink">
              {t('footer.terms')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
