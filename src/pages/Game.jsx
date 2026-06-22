import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const THEMES = {
  nature:  ['🌻', '🌲', '🌸', '🍀', '🌺', '🦋', '🍁', '🌿', '🌈', '🌾', '🌵', '🍄', '🌷', '🏔️', '🌞', '🍃', '🌴', '🌊'],
  animals: ['🦊', '🐱', '🐶', '🐸', '🐧', '🦁', '🐨', '🐼', '🐝', '🦜', '🐬', '🦒', '🐘', '🦓', '🦔', '🐙', '🦄', '🐺'],
  space:   ['🪐', '⭐', '🌙', '☄️', '🚀', '👽', '🌟', '🔭', '🛸', '💫', '🌠', '🌍', '☀️', '🌜', '🪨', '🌌', '🌑', '🛰️'],
}

const COVER = { nature: '🌿', animals: '🐾', space: '✨' }

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function createCards(theme, difficulty) {
  const count = difficulty === 'easy' ? 8 : 18
  const emojis = THEMES[theme].slice(0, count)
  return shuffle([...emojis, ...emojis]).map((emoji, i) => ({
    id: i,
    emoji,
    isFlipped: false,
    isMatched: false,
  }))
}

export default function Game() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const difficulty = state?.difficulty || 'easy'
  const theme = state?.theme || 'nature'

  const [cards, setCards] = useState(() => createCards(theme, difficulty))
  const [flipped, setFlipped] = useState([])
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [started, setStarted] = useState(false)
  const [locked, setLocked] = useState(false)

  const cols = difficulty === 'easy' ? 4 : 6
  const totalPairs = difficulty === 'easy' ? 8 : 18
  const matchedCount = cards.filter(c => c.isMatched).length / 2

  useEffect(() => {
    if (!started) return
    const interval = setInterval(() => setTime(t => t + 1), 1000)
    return () => clearInterval(interval)
  }, [started])

  useEffect(() => {
    if (matchedCount === totalPairs && totalPairs > 0) {
      setTimeout(() => {
        navigate('/results', { state: { moves, time, difficulty, theme } })
      }, 700)
    }
  }, [matchedCount])

  const fmt = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0')
    return `${m}:${(s % 60).toString().padStart(2, '0')}`
  }

  const handleClick = (idx) => {
    if (locked || cards[idx].isFlipped || cards[idx].isMatched) return
    if (flipped.length === 1 && flipped[0] === idx) return

    if (!started) setStarted(true)

    const newCards = cards.map((c, i) => i === idx ? { ...c, isFlipped: true } : c)
    const newFlipped = [...flipped, idx]
    setCards(newCards)
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(m => m + 1)
      setLocked(true)
      const [a, b] = newFlipped

      if (newCards[a].emoji === newCards[b].emoji) {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) =>
            i === a || i === b ? { ...c, isMatched: true } : c
          ))
          setFlipped([])
          setLocked(false)
        }, 600)
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) =>
            i === a || i === b ? { ...c, isFlipped: false } : c
          ))
          setFlipped([])
          setLocked(false)
        }, 1000)
      }
    }
  }

  const isMismatch = (idx) =>
    flipped.length === 2 &&
    flipped.includes(idx) &&
    !cards[idx].isMatched &&
    cards[flipped[0]].emoji !== cards[flipped[1]].emoji

  return (
    <div className="game-page">
      <header className="game-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
        <span className="game-header-title">Mémoire</span>
        <div className="game-stats">
          <span>Moves <strong>{moves}</strong></span>
          <span className="stat-divider">|</span>
          <span>Time <strong>{fmt(time)}</strong></span>
        </div>
      </header>

      <div className="game-info">
        <span>{matchedCount} of {totalPairs} pairs found</span>
        <span>{difficulty === 'easy' ? 'Easy' : 'Hard'} · {cols}×{cols}</span>
      </div>

      <div className="card-grid" style={{ '--cols': cols }}>
        {cards.map((card, idx) => (
          <div
            key={card.id}
            className={[
              'card',
              card.isFlipped || card.isMatched ? 'flipped' : '',
              card.isMatched ? 'matched' : '',
              isMismatch(idx) ? 'mismatch' : '',
            ].join(' ')}
            onClick={() => handleClick(idx)}
          >
            <div className="card-inner">
              <div className="card-cover">{COVER[theme]}</div>
              <div className="card-face">{card.emoji}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
