import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import { CATEGORY_META } from '../categoryMeta'

export default function ConfirmationScreen({ submission, onNewReport }) {
  const { t } = useLang()
  const [stamped, setStamped] = useState(false)
  const meta = CATEGORY_META[submission.category]
  const Icon = meta?.Icon

  useEffect(() => {
    // Slight delay makes the stamp feel like it "lands" rather than just appearing —
    // the one thoughtful micro-interaction: considered, not playful.
    const timer = setTimeout(() => setStamped(true), 220)
    return () => clearTimeout(timer)
  }, [])

  const dateStr = new Date(submission.createdAt).toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-6 pb-2 text-center">
        <h1 className="text-xl font-bold text-ink">{t.confirmationTitle}</h1>
        <p className="text-sm text-ink/60 mt-1">{t.confirmationSubtitle}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col items-center">
        {/* Ticket stub — the signature visual element */}
        <div className="w-full max-w-sm relative">
          <div className="bg-surface rounded-2xl shadow-card border border-black/5 overflow-hidden">
            <div
              className="px-5 py-4 text-center relative overflow-hidden"
              style={{
                background: meta
                  ? `linear-gradient(135deg, ${meta.color}, ${meta.color}CC)`
                  : undefined
              }}
            >
              {stamped && (
                <div
                  className="animate-shine absolute inset-y-0 left-0 w-1/3 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)'
                  }}
                  aria-hidden="true"
                />
              )}
              {Icon && (
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                  <Icon className="w-5 h-5 text-white" />
                </div>
              )}
              <p className="text-white/70 text-xs uppercase tracking-wider">{t.referenceLabel}</p>
              <p
                className={[
                  'font-mono text-2xl font-bold text-white tracking-wider mt-1 transition-all duration-300',
                  stamped ? 'scale-100 opacity-100' : 'scale-125 opacity-0'
                ].join(' ')}
              >
                {submission.referenceId}
              </p>
              {/* perforation notches */}
              <div className="absolute -bottom-2 left-0 right-0 flex justify-between px-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="w-2 h-2 rounded-full bg-bg" />
                ))}
              </div>
            </div>

            <div className="px-5 py-4 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-ink/50">{t.submittedCategory}</span>
                <span className="font-medium text-ink">
                  {t.categories[submission.category]}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink/50">{t.submittedOn}</span>
                <span className="font-medium text-ink">{dateStr}</span>
              </div>
              {submission.description && (
                <div className="text-sm pt-1 border-t border-black/5">
                  <span className="text-ink/50 block mb-1">{t.descriptionLabel}</span>
                  <span className="text-ink/80">{submission.description}</span>
                </div>
              )}
            </div>
          </div>

          {/* Stamp overlay */}
          <div
            className={[
              'absolute -top-3 -right-3 w-16 h-16 rounded-full border-4 border-success flex items-center justify-center bg-success/5 transition-all duration-300',
              stamped ? 'scale-100 opacity-100 rotate-[-12deg]' : 'scale-[2] opacity-0 rotate-0'
            ].join(' ')}
            aria-hidden="true"
          >
            <span className="text-success text-2xl">✓</span>
          </div>
        </div>

        <p className="text-xs text-ink/50 mt-4 text-center max-w-sm">{t.referenceHint}</p>

        {submission.wasOffline && (
          <div className="mt-4 w-full max-w-sm rounded-xl bg-marigold/10 border border-marigold/30 px-4 py-3 text-xs text-marigold-dark text-center">
            {submission.synced ? t.queuedNotice : t.offlineNotice}
          </div>
        )}
      </div>

      <div
        className="p-4 bg-surface"
        style={{ borderTop: '2px solid', borderImage: 'linear-gradient(90deg, #1F3A5F, #E8A93B) 1' }}
      >
        <button
          type="button"
          onClick={onNewReport}
          className="w-full rounded-xl py-3.5 text-base font-semibold bg-gradient-to-r from-civic to-civic-light text-white active:from-civic-dark active:to-civic hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
        >
          {t.newReport}
        </button>
      </div>
    </div>
  )
}
