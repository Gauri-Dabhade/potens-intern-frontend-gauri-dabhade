import { useState, useCallback } from 'react'
import { LangProvider } from './context/LangContext'
import TopBar from './components/TopBar'
import ProgressSteps from './components/ProgressSteps'
import CategoryScreen from './components/CategoryScreen'
import DetailsScreen from './components/DetailsScreen'
import ConfirmationScreen from './components/ConfirmationScreen'
import SubmissionsScreen from './components/SubmissionsScreen'
import CivicBackground from './components/CivicBackground'

const STORAGE_KEY = 'ns_submissions'

function loadSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

function generateReferenceId() {
  const now = new Date()
  const y = now.getFullYear().toString().slice(-2)
  const stamp = `${y}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `NS-${stamp}-${rand}`
}

function saveSubmission(submission) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    existing.push(submission)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
  } catch {
    // localStorage can fail (private mode, quota) — the app still works for this session
  }
}

const emptyDetails = { description: '', photo: null, location: '' }

function AppShell() {
  const [screen, setScreen] = useState(1) // 1 = category, 2 = details, 3 = confirmation, 'submissions' = list
  const [prevScreen, setPrevScreen] = useState(1)
  const [category, setCategory] = useState(null)
  const [details, setDetails] = useState(emptyDetails)
  const [submission, setSubmission] = useState(null)
  const [submissions, setSubmissions] = useState(() => loadSubmissions())

  const handleSubmit = useCallback(() => {
    const record = {
      referenceId: generateReferenceId(),
      category,
      description: details.description,
      hasPhoto: Boolean(details.photo),
      location: details.location,
      createdAt: new Date().toISOString(),
      wasOffline: !navigator.onLine,
      synced: navigator.onLine
    }
    saveSubmission(record)
    setSubmissions((prev) => [...prev, record])
    setSubmission(record)
    setScreen(3)
  }, [category, details])

  const handleNewReport = () => {
    setCategory(null)
    setDetails(emptyDetails)
    setSubmission(null)
    setScreen(1)
  }

  const openSubmissions = () => {
    setSubmissions(loadSubmissions())
    setPrevScreen(screen)
    setScreen('submissions')
  }

  const closeSubmissions = () => setScreen(prevScreen)

  const isSubmissionsScreen = screen === 'submissions'

  return (
    <div className="min-h-screen flex flex-col relative">
       <CivicBackground />
      <TopBar
        onOpenSubmissions={openSubmissions}
        submissionsCount={submissions.length}
        showBack={isSubmissionsScreen}
        onBack={closeSubmissions}
      />
      {!isSubmissionsScreen && screen < 3 && <ProgressSteps current={screen} />}
      <div className="relative z-10 flex-1 flex flex-col max-w-6xl w-full mx-auto px-4 sm:px-8 min-h-[calc(100vh-64px)]">
        <div key={screen} className="animate-screen-in flex flex-col flex-1">
          {screen === 1 && (
            <CategoryScreen
              selected={category}
              onSelect={setCategory}
              onNext={() => setScreen(2)}
            />
          )}
          {screen === 2 && (
            <DetailsScreen
              category={category}
              data={details}
              onChange={setDetails}
              onBack={() => setScreen(1)}
              onSubmit={handleSubmit}
            />
          )}
          {screen === 3 && submission && (
            <ConfirmationScreen submission={submission} onNewReport={handleNewReport} />
          )}
          {isSubmissionsScreen && <SubmissionsScreen submissions={submissions} />}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  )
}
