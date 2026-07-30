import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { loadState, saveState, clearState } from '../utils/storage'
import { t as translate } from '../data/translations'
import { curriculum } from '../data/curriculum'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [view, setView] = useState('welcome')
  const [activeModuleId, setActiveModuleId] = useState(null)

  useEffect(() => {
    saveState(state)
  }, [state])

  const setLanguage = useCallback((lang) => {
    setState((prev) => ({ ...prev, language: lang }))
  }, [])

  const t = useCallback((path) => translate(state.language, path), [state.language])

  const navigate = useCallback((nextView, moduleId = null) => {
    setActiveModuleId(moduleId)
    setView(nextView)
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [])

  const completeModule = useCallback((moduleId, score, total) => {
    setState((prev) => ({
      ...prev,
      completedModules: {
        ...prev.completedModules,
        [moduleId]: { score, total, completedAt: new Date().toISOString() },
      },
    }))
  }, [])

  const setCertificateName = useCallback((name) => {
    setState((prev) => ({ ...prev, certificateName: name }))
  }, [])

  const resetProgress = useCallback(() => {
    clearState()
    setState(loadState())
  }, [])

  const completedCount = Object.keys(state.completedModules).length
  const totalModules = curriculum.length
  const allComplete = completedCount >= totalModules

  const value = useMemo(
    () => ({
      language: state.language,
      setLanguage,
      t,
      view,
      activeModuleId,
      navigate,
      completedModules: state.completedModules,
      completeModule,
      certificateName: state.certificateName,
      setCertificateName,
      resetProgress,
      completedCount,
      totalModules,
      allComplete,
    }),
    [
      state.language,
      state.completedModules,
      state.certificateName,
      setLanguage,
      t,
      view,
      activeModuleId,
      navigate,
      completeModule,
      setCertificateName,
      resetProgress,
      completedCount,
      totalModules,
      allComplete,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within an AppProvider')
  return ctx
}
