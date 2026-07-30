import { useState } from 'react'
import { LayoutGrid, BookOpen, Award, Rocket, Settings, Menu, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import LanguageModal from './LanguageModal'

const LOGO_URL = 'https://i.postimg.cc/qvTKKNQJ/New-Begin-Fin-Logo(White-BG).png'

export default function Header() {
  const { t, navigate, view } = useApp()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { key: 'dashboard', label: t('nav.dashboard'), icon: LayoutGrid },
    { key: 'curriculum', label: t('nav.curriculum'), icon: BookOpen },
    { key: 'certificate', label: t('nav.certificate'), icon: Award },
    { key: 'guide', label: t('nav.guide'), icon: Rocket },
  ]

  return (
    <>
      <header className="glass no-print sticky top-0 z-40 border-b border-slate-200">
        <div className="mx-auto flex max-w-content items-center justify-between px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('welcome')}
            className="flex items-center gap-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <img src={LOGO_URL} alt="BeginFin logo" className="h-8 w-8 rounded-md object-contain" />
            <span className="text-lg font-bold tracking-tight text-ink">{t('appName')}</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => navigate(key)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  view === key ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t('nav.settings')}
              className="ml-1 flex items-center gap-1.5 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink"
            >
              <Settings className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 px-4 py-2 md:hidden">
            {navItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  navigate(key)
                  setMenuOpen(false)
                }}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  view === key ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(true)
                setMenuOpen(false)
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <Settings className="h-4 w-4" strokeWidth={1.75} />
              {t('nav.settings')}
            </button>
          </nav>
        )}
      </header>

      {settingsOpen && <LanguageModal onClose={() => setSettingsOpen(false)} />}
    </>
  )
}
