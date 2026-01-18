import { useState } from 'react'
import type { Tab, Settings } from './types'
import { defaultSettings } from './types'
import { PracticePage } from './pages/PracticePage'
import { LessonPage } from './pages/LessonPage'
import { QuizPage } from './pages/QuizPage'
import { SettingsPage } from './pages/SettingsPage'

function App() {
  const [tab, setTab] = useState<Tab>('practice')
  const [settings, setSettings] = useState<Settings>(defaultSettings)

  const tabs: { id: Tab; label: string }[] = [
    { id: 'lesson', label: '📚 Opetus' },
    { id: 'practice', label: '🕐 Harjoittelu' },
    { id: 'quiz', label: '⭐ Tehtävät' },
    { id: 'settings', label: '⚙️' },
  ]

  return (
    <div className="app">
      <nav className="nav">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`nav-btn ${tab === t.id ? 'active' : ''}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main>
        {tab === 'lesson' && <LessonPage />}
        {tab === 'practice' && <PracticePage settings={settings} />}
        {tab === 'quiz' && <QuizPage />}
        {tab === 'settings' && <SettingsPage settings={settings} onChange={setSettings} />}
      </main>
    </div>
  )
}

export default App
