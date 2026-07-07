import { useRef, useState } from 'react'
import { useLang } from '../context/LangContext'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'
import { CATEGORY_META, hexToRgb } from '../categoryMeta'

export default function DetailsScreen({ category, data, onChange, onBack, onSubmit }) {
  const { t, lang } = useLang()
  const [error, setError] = useState('')
  const meta = CATEGORY_META[category]
  const rgb = meta ? hexToRgb(meta.color) : null
  const Icon = meta?.Icon
  const fileInputRef = useRef(null)
  const { isSupported, isListening, start, stop } = useSpeechRecognition(lang)

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange({ ...data, photo: reader.result })
    reader.readAsDataURL(file)
  }

  const handleVoiceToggle = () => {
    if (isListening) {
      stop()
      return
    }
    start((text) => {
      onChange({ ...data, description: (data.description ? data.description + ' ' : '') + text })
    })
  }

  const handleSubmit = () => {
    if (!data.description || data.description.trim().length === 0) {
      setError(t.errorRequired)
      return
    }
    setError('')
    onSubmit()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-4 pb-2">
        {meta && (
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-2.5"
            style={{ backgroundColor: `rgba(${rgb}, 0.1)` }}
          >
            <Icon className="w-4 h-4" style={{ color: meta.color }} />
            <span className="text-xs font-semibold" style={{ color: meta.color }}>
              {t.categories[category]}
            </span>
          </div>
        )}
        <h1 className="text-xl font-bold text-ink">{t.detailsTitle}</h1>
        <p className="text-sm text-ink/60 mt-1">{t.detailsSubtitle}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-ink/80 mb-1.5">
            {t.descriptionLabel}
          </label>
          <textarea
            id="description"
            rows={4}
            value={data.description}
            onChange={(e) => {
              onChange({ ...data, description: e.target.value })
              if (error) setError('')
            }}
            placeholder={t.descriptionPlaceholder}
            className="w-full rounded-xl border-2 border-black/10 focus:border-civic focus:outline-none px-3.5 py-3 text-sm bg-surface resize-none"
          />
          {error && <p className="text-red-600 text-xs mt-1.5">{error}</p>}
        </div>

        {/* Voice input */}
        <div>
          <label className="block text-sm font-semibold text-ink/80 mb-1.5">{t.voiceLabel}</label>
          {isSupported ? (
            <button
              type="button"
              onClick={handleVoiceToggle}
              className={[
                'w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium border-2 transition-all duration-200',
                isListening
                  ? 'border-marigold bg-marigold/10 text-marigold-dark scale-[1.01]'
                  : 'border-black/10 text-ink/70 active:bg-black/5 hover:border-black/20'
              ].join(' ')}
            >
              <span className="relative flex items-center justify-center w-2.5 h-2.5">
                {isListening && (
                  <>
                    <span className="mic-ring absolute inline-flex h-full w-full rounded-full bg-marigold" />
                    <span
                      className="mic-ring absolute inline-flex h-full w-full rounded-full bg-marigold"
                      style={{ animationDelay: '0.5s' }}
                    />
                  </>
                )}
                <span
                  className={[
                    'relative w-2.5 h-2.5 rounded-full',
                    isListening ? 'bg-marigold' : 'bg-ink/30'
                  ].join(' ')}
                  aria-hidden="true"
                />
              </span>
              {isListening ? t.voiceStop : t.voiceStart}
            </button>
          ) : (
            <p className="text-xs text-ink/40 italic">{t.voiceUnsupported}</p>
          )}
        </div>

        {/* Photo */}
        <div>
          <label className="block text-sm font-semibold text-ink/80 mb-1.5">{t.photoLabel}</label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhoto}
            className="hidden"
          />
          {data.photo ? (
            <div className="relative">
              <img
                src={data.photo}
                alt="Attached issue"
                className="w-full h-40 object-cover rounded-xl border-2 border-black/10"
              />
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-medium text-civic underline"
                >
                  {t.photoChange}
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ ...data, photo: null })}
                  className="text-xs font-medium text-red-600 underline"
                >
                  {t.photoRemove}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-xl border-2 border-dashed py-6 text-sm active:bg-black/5"
              style={{
                borderColor: rgb ? `rgba(${rgb}, 0.35)` : undefined,
                backgroundColor: rgb ? `rgba(${rgb}, 0.04)` : undefined,
                color: meta ? meta.color : undefined
              }}
            >
              {t.photoButton}
            </button>
          )}
        </div>

        {/* Location note */}
        <div>
          <label htmlFor="location" className="block text-sm font-semibold text-ink/80 mb-1.5">
            {t.locationLabel}
          </label>
          <input
            id="location"
            type="text"
            value={data.location}
            onChange={(e) => onChange({ ...data, location: e.target.value })}
            placeholder={t.locationPlaceholder}
            className="w-full rounded-xl border-2 border-black/10 focus:border-civic focus:outline-none px-3.5 py-3 text-sm bg-surface"
          />
        </div>
      </div>

      <div
        className="p-4 bg-surface flex gap-3"
        style={{ borderTop: '2px solid', borderImage: 'linear-gradient(90deg, #1F3A5F, #E8A93B) 1' }}
      >
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl px-5 py-3.5 text-base font-semibold text-ink/70 border-2 border-black/10 active:bg-black/5"
        >
          {t.back}
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="flex-1 rounded-xl py-3.5 text-base font-semibold bg-gradient-to-r from-civic to-civic-light text-white active:from-civic-dark active:to-civic hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200"
        >
          {t.submit}
        </button>
      </div>
    </div>
  )
}
