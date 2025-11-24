import { useEffect, useMemo, useState } from 'react'

const MOODS = [
  { id: 'happy', emoji: '😄', label: 'Happy' },
  { id: 'neutral', emoji: '😐', label: 'Neutral' },
  { id: 'sad', emoji: '😞', label: 'Sad' },
  { id: 'angry', emoji: '😡', label: 'Angry' },
  { id: 'tired', emoji: '😴', label: 'Tired' },
] as const

type MoodId = (typeof MOODS)[number]['id']

type MoodRecord = {
  date: string
  mood: MoodId
}

const STORAGE_KEY = 'mood-tracker-data'
const TODAY_MOOD_KEY = 'mood-tracker-today'

const getToday = () => new Date().toISOString().slice(0, 10)
const DAY_IN_MS = 1000 * 60 * 60 * 24

const parseDate = (value: string) => new Date(`${value}T00:00:00`)

// Load data from localStorage
const loadMoodHistory = (): MoodRecord[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load mood history:', error)
  }
  return []
}

const loadTodayMood = (): MoodId | null => {
  try {
    const stored = localStorage.getItem(TODAY_MOOD_KEY)
    const today = getToday()
    if (stored) {
      const { date, mood } = JSON.parse(stored)
      // Only return today's mood if it's actually from today
      if (date === today) {
        return mood
      }
    }
  } catch (error) {
    console.error('Failed to load today mood:', error)
  }
  return null
}

export function App() {
  const [todayMood, setTodayMood] = useState<MoodId | null>(() => loadTodayMood())
  const [moodHistory, setMoodHistory] = useState<MoodRecord[]>(() => loadMoodHistory())

  // Check if we need to clear today's mood (new day)
  useEffect(() => {
    const today = getToday()
    const stored = localStorage.getItem(TODAY_MOOD_KEY)
    if (stored) {
      try {
        const { date } = JSON.parse(stored)
        if (date !== today) {
          // New day, clear today's mood
          setTodayMood(null)
          localStorage.removeItem(TODAY_MOOD_KEY)
        }
      } catch {
        // Invalid data, clear it
        setTodayMood(null)
        localStorage.removeItem(TODAY_MOOD_KEY)
      }
    }
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(moodHistory))
    } catch (error) {
      console.error('Failed to save mood history:', error)
    }
  }, [moodHistory])

  useEffect(() => {
    try {
      const today = getToday()
      if (todayMood) {
        localStorage.setItem(TODAY_MOOD_KEY, JSON.stringify({ date: today, mood: todayMood }))
      } else {
        localStorage.removeItem(TODAY_MOOD_KEY)
      }
    } catch (error) {
      console.error('Failed to save today mood:', error)
    }
  }, [todayMood])

  const todayMoodLabel = MOODS.find(({ id }) => id === todayMood)?.label ?? null
  const todayDisplay = MOODS.find(({ id }) => id === todayMood)

  const handleMoodSelect = (moodId: MoodId) => {
    const today = getToday()
    setTodayMood(moodId)
    setMoodHistory((prev: MoodRecord[]) => {
      const existingIndex = prev.findIndex((entry: MoodRecord) => entry.date === today)
      if (existingIndex !== -1) {
        const updated = [...prev]
        updated[existingIndex] = { date: today, mood: moodId }
        return updated
      }
      return [...prev, { date: today, mood: moodId }]
    })
  }

  const historyToDisplay = useMemo(
    () => [...moodHistory].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [moodHistory],
  )

  const moodCounts = useMemo(() => {
    return MOODS.reduce<Record<MoodId, number>>((acc, { id }) => {
      acc[id] = moodHistory.filter((entry: MoodRecord) => entry.mood === id).length
      return acc
    }, {} as Record<MoodId, number>)
  }, [moodHistory])

  const maxCount = Math.max(0, ...(Object.values(moodCounts) as number[]))

  const favoriteMood = useMemo(() => {
    const [topMood] =
      Object.entries(moodCounts).sort(([, a], [, b]) => b - a) ?? []
    if (!topMood || topMood[1] === 0) return null
    return MOODS.find((mood) => mood.id === topMood[0])
  }, [moodCounts])

  const currentStreak = useMemo(() => {
    if (moodHistory.length === 0) return 0
    const sorted = [...moodHistory].sort((a, b) => a.date.localeCompare(b.date))
    let streak = 1
    let maxStreak = 1
    for (let i = 1; i < sorted.length; i += 1) {
      const prev = parseDate(sorted[i - 1].date).getTime()
      const current = parseDate(sorted[i].date).getTime()
      if (current - prev <= DAY_IN_MS) {
        streak += 1
      } else {
        streak = 1
      }
      maxStreak = Math.max(maxStreak, streak)
    }
    return maxStreak
  }, [moodHistory])

  const lastLogged = historyToDisplay[0]

  return (
    <main className="app-shell">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <header>
        <p className="eyebrow">Emoji Mood Studio</p>
        <h1>
          Track your vibes,
          <br />
          celebrate your patterns.
        </h1>
        <p>Log how you feel each day and watch your mood trends over time.</p>
      </header>

      <section className="panel snapshot">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Quick glance</p>
            <h2>Mood snapshot</h2>
          </div>
          {favoriteMood && (
            <span className="badge">
              ⭐ Frequent: {favoriteMood.emoji} {favoriteMood.label}
            </span>
          )}
        </div>
        <div className="stats-grid">
          <article className="stat-card">
            <p className="stat-label">Today&apos;s vibe</p>
            <p className="stat-value">
              {todayMood && todayMoodLabel ? (
                <>
                  {todayDisplay?.emoji} {todayMoodLabel}
                </>
              ) : (
                'Not logged'
              )}
            </p>
            <p className="stat-helper">
              Tap an emoji below to capture how you feel right now.
            </p>
          </article>
          <article className="stat-card">
            <p className="stat-label">Entries logged</p>
            <p className="stat-value">{moodHistory.length}</p>
            <p className="stat-helper">
              {moodHistory.length === 0
                ? 'Start your journey today.'
                : `Last entry: ${lastLogged?.date ?? '—'}`}
            </p>
          </article>
          <article className="stat-card">
            <p className="stat-label">Streak record</p>
            <p className="stat-value">{currentStreak} days</p>
            <p className="stat-helper">
              Come back tomorrow to keep the streak alive.
            </p>
          </article>
        </div>
      </section>

      <section className="panel">
        <h2>Pick Today&apos;s Mood</h2>
        <div className="emoji-grid">
          {MOODS.map((mood) => (
            <button
              key={mood.id}
              type="button"
              onClick={() => handleMoodSelect(mood.id)}
              className={`emoji-button ${
                todayMood === mood.id ? 'selected' : ''
              }`}
            >
              <span className="emoji" role="img" aria-label={mood.label}>
                {mood.emoji}
              </span>
              <span className="label">{mood.label}</span>
            </button>
          ))}
        </div>
        <p className="today-readout">
          {todayMood && todayMoodLabel ? (
            <>
              Today you feel <span className="highlight">{todayDisplay?.emoji}</span>{' '}
              {todayMoodLabel}.
            </>
          ) : (
            "You haven't logged your mood yet."
          )}
        </p>
      </section>

      {moodHistory.length > 0 && (
        <section className="panel">
          <h2>Mood History</h2>
          <ul className="history-list">
            {historyToDisplay.map((entry: MoodRecord) => {
              const mood = MOODS.find((item) => item.id === entry.mood)
              return (
                <li key={entry.date}>
                  <span className="history-date">{entry.date}</span>
                  <span className="history-mood">
                    {mood?.emoji} {mood?.label}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="panel">
        <h2>Mood Chart</h2>
        {maxCount === 0 ? (
          <p className="muted">Log moods to see your trend chart.</p>
        ) : (
          <ul className="chart">
            {MOODS.map((mood) => {
              const count = moodCounts[mood.id]
              const width = maxCount ? (count / maxCount) * 100 : 0
              return (
                <li key={mood.id} className="chart-row">
                  <span className="chart-label">
                    {mood.emoji} {mood.label}
                  </span>
                  <div className="chart-bar">
                    <div
                      className="chart-bar-fill"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                  <span className="chart-count">{count}</span>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App

