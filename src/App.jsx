import { useState } from 'react'
import './App.css'

const SOCIALS = [
  { name: 'Twitch', url: 'https://www.twitch.tv/siroblidium', icon: '🎮' },
  { name: 'YouTube', url: 'https://www.youtube.com/@siroblidium3719', icon: '▶' },
  { name: 'Kick', url: 'https://kick.com/siroblidium', icon: '⚡' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100063691801432&locale=es_LA', icon: '📘' },
]

const GAMES = [
  { name: 'ARK', desc: 'Supervivencia prehistórica', color: '#2d5a27' },
  { name: 'Rust', desc: 'Caos en el yermo', color: '#8b4513' },
  { name: 'Tarkov', desc: 'Extracción letal', color: '#1a1a2e' },
  { name: 'LoL', desc: 'Competitivo al máximo', color: '#0a2351' },
  { name: 'TFT', desc: 'Auto-chess táctico', color: '#3b1f4e' },
]

export default function App() {
  const [copied, setCopied] = useState(false)

  const copyDiscord = () => {
    navigator.clipboard.writeText('siroblidium')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="logo-frame">
            <img src="/logo.jpg" alt="Sir Oblidium" className="logo" />
          </div>
          <h1 className="hero-title">SIR OBLIDIUM</h1>
          <p className="hero-tagline">
            "Ni el más tóxico, ni el más tryhard.<br />
            <span className="highlight">Simplemente Sir Oblidium."</span>
          </p>
          <div className="social-row">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <span className="social-icon">{s.icon}</span>
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="scroll-hint">↓</div>
      </header>

      <section className="section games-section">
        <h2 className="section-title">Juegos</h2>
        <p className="section-sub">Lo que verás en el canal</p>
        <div className="games-grid">
          {GAMES.map((g) => (
            <div key={g.name} className="game-card" style={{ borderColor: g.color }}>
              <div className="game-bg" style={{ background: `linear-gradient(135deg, ${g.color}22, transparent)` }} />
              <h3 className="game-name">{g.name}</h3>
              <p className="game-desc">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section discord-section">
        <h2 className="section-title">Comunidad</h2>
        <p className="section-sub">Únete al discord — caos organizado</p>
        <button className="discord-btn" onClick={copyDiscord}>
          {copied ? '✓ Copiado!' : 'Discord: siroblidium'}
        </button>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sir Oblidium</p>
        <p className="footer-powered">Hecho con el apoyo de SuperNEXUS</p>
      </footer>
    </div>
  )
}
