import { useLang } from '../context/LangContext'
import { CATEGORY_META, hexToRgb } from '../categoryMeta'

export default function CategoryScreen({ selected, onSelect, onNext }) {
  const { t } = useLang()

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-4 pb-2">
        <h1 className="text-xl font-bold text-ink">{t.categoryTitle}</h1>
        <p className="text-sm text-ink/60 mt-1">{t.categorySubtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 py-4 flex-1 overflow-y-auto">
        {Object.entries(t.categories).map(([key, label], index) => {
          const isSelected = selected === key
          const meta = CATEGORY_META[key]
          const rgb = hexToRgb(meta.color)
          const Icon = meta.Icon
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              style={{
                borderColor: isSelected ? meta.color : `rgba(${rgb}, 0.25)`,
                backgroundColor: `rgba(${rgb}, ${isSelected ? 0.1 : 0.045})`,
                animationDelay: `${index * 45}ms`
              }}
              className={[
                'animate-card-in flex flex-col items-center justify-center gap-2.5 rounded-2xl border-2 px-3 py-5 text-center transition-all duration-150 hover:-translate-y-0.5 active:scale-95',
                isSelected && 'shadow-card'
              ].join(' ')}
              aria-pressed={isSelected}
            >
              <span
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `rgba(${rgb}, ${isSelected ? 0.16 : 0.1})` }}
              >
                <Icon className="w-6 h-6" style={{ color: meta.color }} />
              </span>
              <span
                className="text-sm font-semibold leading-tight"
                style={{ color: isSelected ? meta.color : '#14181F' }}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>

      <div
        className="p-4 bg-surface"
        style={{ borderTop: '2px solid', borderImage: 'linear-gradient(90deg, #1F3A5F, #E8A93B) 1' }}
      >
        <button
          type="button"
          disabled={!selected}
          onClick={onNext}
          className={[
            'w-full rounded-xl py-3.5 text-base font-semibold transition-colors',
            selected
              ? 'bg-gradient-to-r from-civic to-civic-light text-white active:from-civic-dark active:to-civic hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200'
              : 'bg-black/10 text-ink/30 cursor-not-allowed'
          ].join(' ')}
        >
          {t.next}
        </button>
      </div>
    </div>
  )
}
