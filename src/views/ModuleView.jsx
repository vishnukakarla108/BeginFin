import { useMemo, useState } from 'react'
import { ArrowLeft, CircleCheck, CircleX, PartyPopper, ArrowRight, RotateCcw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { getModule, getModuleContent, curriculum } from '../data/curriculum'
import ModuleIcon from '../components/IconMap'

const PASS_THRESHOLD = 0.75

export default function ModuleView() {
  const { t, language, navigate, activeModuleId, completeModule, completedModules } = useApp()

  const mod = getModule(activeModuleId)
  const content = mod ? getModuleContent(mod, language) : null
  const moduleIndex = curriculum.findIndex((m) => m.id === activeModuleId)
  const nextModule = curriculum[moduleIndex + 1]

  const [answers, setAnswers] = useState(() => Array(content?.quiz.length ?? 0).fill(null))
  const [submitted, setSubmitted] = useState(false)
  const [attemptKey, setAttemptKey] = useState(0)

  const alreadyComplete = Boolean(completedModules[activeModuleId])

  const score = useMemo(() => {
    if (!content) return 0
    return answers.reduce((acc, ans, i) => (ans === content.quiz[i].correct ? acc + 1 : acc), 0)
  }, [answers, content])

  if (!mod || !content) {
    return (
      <div className="mx-auto max-w-content px-4 py-14 text-center">
        <p className="text-slate-600">Module not found.</p>
        <button type="button" onClick={() => navigate('dashboard')} className="btn-primary mt-4">
          {t('module.backToDashboard')}
        </button>
      </div>
    )
  }

  const total = content.quiz.length
  const passed = submitted && score / total >= PASS_THRESHOLD
  const allAnswered = answers.every((a) => a !== null)

  const handleSelect = (qIndex, optIndex) => {
    if (submitted) return
    setAnswers((prev) => {
      const next = [...prev]
      next[qIndex] = optIndex
      return next
    })
  }

  const handleSubmit = () => {
    if (!allAnswered) return
    setSubmitted(true)
    if (score / total >= PASS_THRESHOLD) {
      completeModule(mod.id, score, total)
    }
  }

  const handleRetake = () => {
    setAnswers(Array(total).fill(null))
    setSubmitted(false)
    setAttemptKey((k) => k + 1)
  }

  return (
    <div className="mx-auto max-w-content px-4 py-10 sm:px-6 sm:py-14">
      <button type="button" onClick={() => navigate('dashboard')} className="btn-ghost mb-6 -ml-4">
        <ArrowLeft className="h-4 w-4" />
        {t('module.back')}
      </button>

      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100">
          <ModuleIcon name={mod.icon} className="h-6 w-6 text-ink" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {t('dashboard.moduleLabel')} {moduleIndex + 1}/{curriculum.length}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{content.title}</h1>
        </div>
      </div>

      <div className="space-y-8">
        {content.sections.map((section) => (
          <article key={section.heading} className="card p-6 sm:p-8">
            <h2 className="mb-3 text-lg font-semibold text-ink">{section.heading}</h2>
            <p className="leading-relaxed text-slate-700">{section.body}</p>
          </article>
        ))}
      </div>

      {/* Quiz */}
      <div key={attemptKey} className="card mt-10 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink">{t('module.quizTitle')}</h2>
        <p className="mt-1 mb-6 text-sm text-slate-600">{t('module.quizSubtitle')}</p>

        <div className="space-y-6">
          {content.quiz.map((q, qIndex) => {
            const selected = answers[qIndex]
            return (
              <div key={q.question} className="border-t border-slate-100 pt-6 first:border-t-0 first:pt-0">
                <p className="mb-3 font-semibold text-ink">
                  {t('module.question')} {qIndex + 1}. {q.question}
                </p>
                <div className="flex flex-col gap-2">
                  {q.options.map((opt, optIndex) => {
                    const isSelected = selected === optIndex
                    const isCorrectOpt = optIndex === q.correct
                    let stateClasses = 'border-slate-200 hover:border-slate-300'
                    if (submitted) {
                      if (isCorrectOpt) stateClasses = 'border-emerald-400 bg-emerald-50'
                      else if (isSelected && !isCorrectOpt) stateClasses = 'border-red-300 bg-red-50'
                    } else if (isSelected) {
                      stateClasses = 'border-ink bg-slate-50'
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleSelect(qIndex, optIndex)}
                        className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${stateClasses}`}
                      >
                        <span className="text-ink">{opt}</span>
                        {submitted && isCorrectOpt && <CircleCheck className="h-4 w-4 flex-shrink-0 text-emerald-600" />}
                        {submitted && isSelected && !isCorrectOpt && <CircleX className="h-4 w-4 flex-shrink-0 text-red-500" />}
                      </button>
                    )
                  })}
                </div>
                {submitted && (
                  <p className="mt-2 text-xs text-slate-500">{q.explanation}</p>
                )}
              </div>
            )
          })}
        </div>

        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="btn-primary mt-8 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t('module.submit')}
          </button>
        ) : (
          <div className="mt-8 rounded-lg bg-slate-50 p-5">
            <div className="mb-3 flex items-center gap-2">
              {passed ? (
                <PartyPopper className="h-5 w-5 text-emerald-600" />
              ) : (
                <CircleX className="h-5 w-5 text-red-500" />
              )}
              <p className="font-semibold text-ink">{passed ? t('module.passed') : t('module.failed')}</p>
            </div>
            <p className="mb-4 text-sm text-slate-600">
              {t('module.yourScore')}: {score} / {total}
            </p>
            <div className="flex flex-wrap gap-3">
              {!passed && (
                <button type="button" onClick={handleRetake} className="btn-secondary">
                  <RotateCcw className="h-4 w-4" />
                  {t('module.retake')}
                </button>
              )}
              {passed && nextModule && (
                <button type="button" onClick={() => navigate('module', nextModule.id)} className="btn-primary">
                  {t('module.nextModule')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button type="button" onClick={() => navigate('dashboard')} className="btn-secondary">
                {t('module.backToDashboard')}
              </button>
            </div>
          </div>
        )}
      </div>

      {alreadyComplete && !submitted && (
        <p className="mt-4 text-center text-sm text-emerald-700">{t('module.moduleComplete')}</p>
      )}
    </div>
  )
}
