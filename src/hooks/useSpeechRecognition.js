import { useEffect, useRef, useState, useCallback } from 'react'

// Wraps the browser's SpeechRecognition (webkitSpeechRecognition on Chrome).
// Returns transcript text as the user speaks; caller decides how to merge it
// into their own text field.
export function useSpeechRecognition(lang) {
  const [isListening, setIsListening] = useState(false)
  const [isSupported, setIsSupported] = useState(false)
  const recognitionRef = useRef(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setIsSupported(false)
      return
    }
    setIsSupported(true)
    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = false
    recognitionRef.current = recognition

    return () => {
      recognition.stop()
    }
  }, [])

  const start = useCallback(
    (onResult) => {
      const recognition = recognitionRef.current
      if (!recognition) return
      // hi-IN speech models are shipped by Chrome for Hindi; fall back to en-IN
      recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN'

      recognition.onresult = (event) => {
        let finalText = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalText += event.results[i][0].transcript
          }
        }
        if (finalText) onResult(finalText.trim())
      }
      recognition.onerror = () => setIsListening(false)
      recognition.onend = () => setIsListening(false)

      try {
        recognition.start()
        setIsListening(true)
      } catch {
        // start() throws if already started — ignore
      }
    },
    [lang]
  )

  const stop = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  return { isSupported, isListening, start, stop }
}
