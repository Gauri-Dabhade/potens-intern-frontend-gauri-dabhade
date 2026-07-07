import { useLang } from '../context/LangContext'

export default function ProgressSteps({ current }) {
  const { t } = useLang()
  return (
    <div className="flex items-center gap-2 px-5 pt-5" aria-label="Progress">
      {t.steps.map((label, i) => {
        const stepNum = i + 1
        const state = stepNum < current ? 'done' : stepNum === current ? 'active' : 'upcoming'
        return (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div
              className={[
                'flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold shrink-0 transition-all duration-300 shadow-sm',
                state === 'done' && 'bg-gradient-to-br from-civic to-civic-light text-white',
                state === 'active' && 'bg-gradient-to-br from-marigold to-marigold-dark text-white scale-110',
                state === 'upcoming' && 'bg-white text-ink/40 border-2 border-black/10 shadow-none'
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {stepNum}
            </div>
            <span
              className={[
                'text-xs font-semibold hidden sm:inline',
                state === 'upcoming' ? 'text-ink/40' : 'text-ink/80'
              ].join(' ')}
            >
              {label}
            </span>
            {stepNum < t.steps.length && (
              <div
                className={[
                  'h-1 flex-1 rounded-full transition-colors duration-300',
                  state === 'done' ? 'bg-gradient-to-r from-civic to-marigold' : 'bg-black/10'
                ].join(' ')}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
