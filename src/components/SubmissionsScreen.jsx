import { useLang } from '../context/LangContext'
import { CATEGORY_META, hexToRgb } from '../categoryMeta'
import { ClipboardIcon } from './icons'

export default function SubmissionsScreen({ submissions }) {
  const { t } = useLang()

  const sorted = [...submissions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-4 pb-2">
        <h1 className="text-xl font-bold text-ink">{t.submissionsTitle}</h1>
        <p className="text-sm text-ink/60 mt-1">{t.submissionsSubtitle}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {sorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center h-full py-16">
            <div className="w-14 h-14 rounded-full bg-black/5 flex items-center justify-center mb-3">
              <ClipboardIcon className="w-7 h-7 text-ink/30" />
            </div>
            <p className="text-sm font-semibold text-ink/60">{t.submissionsEmpty}</p>
            <p className="text-xs text-ink/40 mt-1">{t.submissionsEmptyHint}</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {sorted.map((submission) => {
              const meta = CATEGORY_META[submission.category]
              const Icon = meta?.Icon
              const rgb = meta ? hexToRgb(meta.color) : null
              const dateStr = new Date(submission.createdAt).toLocaleString(undefined, {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
              return (
                <li
                  key={submission.referenceId}
                  className="bg-surface rounded-2xl border border-black/5 shadow-card px-4 py-3.5"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: rgb ? `rgba(${rgb}, 0.12)` : 'rgba(0,0,0,0.06)' }}
                    >
                      {Icon && <Icon className="w-5 h-5" style={{ color: meta.color }} />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-ink truncate">
                          {t.categories[submission.category] || submission.category}
                        </p>
                        <span
                          className={[
                            'shrink-0 text-[10px] font-bold uppercase tracking-wide rounded-full px-2 py-0.5',
                            submission.synced
                              ? 'bg-success/10 text-success'
                              : 'bg-marigold/15 text-marigold-dark'
                          ].join(' ')}
                        >
                          {submission.synced ? t.syncedLabel : t.pendingLabel}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-ink/40 mt-0.5">{submission.referenceId}</p>
                      {submission.description && (
                        <p className="text-sm text-ink/70 mt-1.5 line-clamp-2">
                          {submission.description}
                        </p>
                      )}
                      <p className="text-[11px] text-ink/40 mt-1.5">{dateStr}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
