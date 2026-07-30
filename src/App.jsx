import { useApp } from './context/AppContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Welcome from './views/Welcome'
import Dashboard from './views/Dashboard'
import CurriculumView from './views/CurriculumView'
import ModuleView from './views/ModuleView'
import Certificate from './views/Certificate'
import Guide from './views/Guide'
import Legal from './views/Legal'

const VIEWS = {
  welcome: Welcome,
  dashboard: Dashboard,
  curriculum: CurriculumView,
  module: ModuleView,
  certificate: Certificate,
  guide: Guide,
  legal: Legal,
}

export default function App() {
  const { view, activeModuleId } = useApp()
  const ActiveView = VIEWS[view] || Welcome
  const viewKey = view === 'module' ? `module-${activeModuleId}` : view

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ActiveView key={viewKey} />
      </main>
      <Footer />
    </div>
  )
}
