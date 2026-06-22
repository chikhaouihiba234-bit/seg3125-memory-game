import { useNavigate, useLocation } from 'react-router-dom'

export default function Results() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { moves, time, difficulty, theme } = state || {}

  const fmt = (s) => {
    if (!s && s !== 0) return '00:00'
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    return `${m}:${(s % 60).toString().padStart(2, '0')}`
  }

  const themeLabel = theme ? theme.charAt(0).toUpperCase() + theme.slice(1) : 'Nature'

  return (
    <div className="results-page">
      <div className="results-card">
        <div className="results-icon">✓</div>
        <h1 className="results-title">You did it!</h1>
        <p className="results-sub">
          {difficulty === 'easy' ? 'Easy' : 'Hard'} mode · {themeLabel} theme · {difficulty === 'easy' ? '4×4' : '6×6'} grid
        </p>

        <div className="results-stats">
          <div className="stat-card">
            <div className="stat-num">{moves ?? 0}</div>
            <div className="stat-label">MOVES</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">{fmt(time)}</div>
            <div className="stat-label">TIME</div>
          </div>
        </div>

        <p className="results-message">Great job! Keep playing to improve your memory.</p>

        <button
          className="play-btn"
          onClick={() => navigate('/game', { state: { difficulty, theme } })}
        >
          Play Again
        </button>
        <button className="outline-btn" onClick={() => navigate('/')}>
          Change Settings
        </button>
      </div>
    </div>
  )
}
