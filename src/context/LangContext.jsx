import { createContext, useContext, useState, useMemo, useCallback } from 'react'
import { translations } from '../i18n'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('ns_lang') || 'en')

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === 'en' ? 'hi' : 'en'
      localStorage.setItem('ns_lang', next)
      return next
    })
  }, [])

  const t = useMemo(() => translations[lang], [lang])

  const value = useMemo(() => ({ lang, toggleLang, t }), [lang, toggleLang, t])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
