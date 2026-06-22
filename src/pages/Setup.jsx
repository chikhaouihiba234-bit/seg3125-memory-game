import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Setup() {
  const [difficulty, setDifficulty] = useState('easy')
  const [theme, setTheme] = useState('nature')
  const navigate = useNavigate()

  const themes = [
    { id: 'nature',  icon: '🌿', label: 'Nature',  sub: 'Leaves & forests' },
    { id: 'animals', icon: '🐾', label: 'Animals', sub: 'Wild creatures' },
    { id: 'space',   icon: '🪐', label: 'Space',   sub: 'Stars & planets' },
  ]

  return (
    <div className="setup-page">
      <div className="setup-card">
        <h1 className="game-title">Mémoire</h1>
        <p className="game-subtitle">Train your memory, one card at a time.</p>

        <div className="selector-section">
          <span className="selector-label">DIFFICULTY</span>
          <div className="difficulty-toggle">
            <button
              className={`diff-btn ${difficulty === 'easy' ? 'active' : ''}`}
              onClick={() => setDifficulty('easy')}
            >
              Easy
              <span className="diff-sub">8 pairs · 4×4</span>
            </button>
            <button
              className={`diff-btn ${difficulty === 'hard' ? 'active' : ''}`}
              onClick={() => setDifficulty('hard')}
            >
              Hard
              <span className="diff-sub">18 pairs · 6×6</span>
            </button>
          </div>
        </div>

        <div className="selector-section">
          <span className="selector-label">CARD THEME</span>
          <div className="theme-grid">
            {themes.map(t => (
              <button
                key={t.id}
                className={`theme-card ${theme === t.id ? 'active' : ''}`}
                onClick={() => setTheme(t.id)}
              >
                <span className="theme-icon">{t.icon}</span>
                <span className="theme-name">{t.label}</span>
                <span className="theme-sub">{t.sub}</span>
              </button>
            ))}
          </div>
        </div>

        <button className="play-btn" onClick={() => navigate('/game', { state: { difficulty, theme } })}>
          Play
        </button>
        <p className="setup-hint">
          {difficulty === 'easy' ? '4×4' : '6×6'} grid · {difficulty === 'easy' ? 16 : 36} cards · {themes.find(t => t.id === theme)?.label} theme
        </p>
      </div>
    </div>
  )
}
