import { useEffect, useRef, useState } from 'react'
import imgArrowIcon from './assets/f032fb5d57775636.svg'
import imgCameraIcon from './assets/a6d87d47f07fa186.png'
import imgFooterGradient from './assets/footer-gradient.png'
import imgLogoEight from './assets/3afdba642a1582e7.png'
import imgMicIcon from './assets/56f419f0c0c6651e.svg'
import imgPaginationDots from './assets/05ebbc767297f19d.svg'
import imgPhoneHero from './assets/969b845533ff9c82.png'
import imgSourceOne from './assets/4b238057f7fa9cd2.png'
import imgSourceTwo from './assets/1af2d3b59998345f.png'
import imgSourceThree from './assets/00fbcbdb598c0624.png'
import { PlatformMarquee } from './PlatformLogos'
import './App.css'

const RATING_ROWS = [
  { label: 'Camera', filled: 5, tone: 'good', summary: 'Best in class' },
  { label: 'Display', filled: 5, tone: 'good', summary: '120Hz, bright' },
  { label: 'Battery', filled: 4, tone: 'good', summary: 'Full day+' },
  { label: 'Value', filled: 2, tone: 'warn', summary: 'Pricey' },
] as const

const WAVE_SPEED_VW_PER_SEC = 100 / 10 // 10s full cycle
const IDLE_TIMEOUT_MS = 2500

function App() {
  const [prompt, setPrompt] = useState('')
  const [isActive, setIsActive] = useState(false)
  const crestRef = useRef<HTMLImageElement | null>(null)
  const idleTimerRef = useRef<number | null>(null)
  const targetDirRef = useRef<-1 | 1>(-1) // -1 = right-to-left (typing), +1 = left-to-right (backspace/delete)
  const velocityRef = useRef(-WAVE_SPEED_VW_PER_SEC)
  const phaseRef = useRef(0)

  const triggerActivity = () => {
    setIsActive(true)
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current)
    }
    idleTimerRef.current = window.setTimeout(() => {
      idleTimerRef.current = null
      setIsActive(false)
    }, IDLE_TIMEOUT_MS)
  }

  useEffect(() => {
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isActive) return

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const targetVelocity = targetDirRef.current * WAVE_SPEED_VW_PER_SEC
      velocityRef.current +=
        (targetVelocity - velocityRef.current) * Math.min(1, dt * 8)

      phaseRef.current =
        (((phaseRef.current + velocityRef.current * dt) % 100) + 100) % 100

      if (crestRef.current) {
        crestRef.current.style.setProperty(
          '--wave-x',
          `${phaseRef.current.toFixed(3)}vw`,
        )
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isActive])

  return (
    <div className="page">
      {/* Bottom grainy gradient — bottom stays anchored while wave rolls RTL on type, LTR on backspace */}
      <div
        className={`footer-tide${isActive ? ' footer-tide--active' : ''}`}
        aria-hidden="true"
      >
        <img
          alt=""
          className="footer-gradient footer-gradient--base"
          src={imgFooterGradient}
          width={2599}
          height={471}
        />
        <img
          ref={crestRef}
          alt=""
          className="footer-gradient footer-gradient--crest"
          src={imgFooterGradient}
          width={2599}
          height={471}
        />
      </div>

      {/* NavBar — Figma node 96:55 */}
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Save8 home">
          <span className="brand-wordmark">Save</span>
          <img
            alt=""
            className="brand-mark"
            src={imgLogoEight}
            width={20}
            height={31}
          />
        </a>

        <div className="header-actions">
          <button type="button" className="btn-signup">
            Sign up
          </button>
          <button type="button" className="btn-login">
            <span className="btn-login-text">Login</span>
          </button>
        </div>
      </header>

      {/* HeroSection — Figma node 96:67 / 96:68 */}
      <main id="top" className="hero-stage">
        <div className="hero-row">
          {/* Left Column — Figma node 96:69 */}
          <div className="hero-left">
            <div className="hero-top">
              <div className="hero-copy">
                <h1 className="hero-title">What are we buying today?</h1>
                <p className="hero-subtitle">
                  Save8 finds the best deals across all digital shopping platforms
                  in India, Personalized for your location and shopping
                </p>
              </div>

              <div className="hero-prompt-block">
                <form className="search-pill" role="search">
                  <button
                    type="button"
                    className="search-camera-btn"
                    aria-label="Search with image"
                  >
                    <img
                      alt=""
                      className="search-camera-img"
                      src={imgCameraIcon}
                      width={48}
                      height={48}
                    />
                  </button>

                  <label htmlFor="agent-prompt" className="visually-hidden">
                    Ask Agent8
                  </label>
                  <input
                    id="agent-prompt"
                    type="text"
                    className="search-input"
                    placeholder="Ask Agent8.."
                    value={prompt}
                    onKeyDown={(event) => {
                      if (
                        (event.key === 'Backspace' || event.key === 'Delete') &&
                        prompt.length > 0
                      ) {
                        targetDirRef.current = 1
                        triggerActivity()
                      }
                    }}
                    onChange={(event) => {
                      const next = event.target.value
                      if (next.length < prompt.length) {
                        targetDirRef.current = 1
                      } else if (next.length > prompt.length) {
                        targetDirRef.current = -1
                      }
                      setPrompt(next)
                      triggerActivity()
                    }}
                  />

                  <div className="search-actions">
                    <button
                      type="button"
                      className="search-mic-btn"
                      aria-label="Voice input"
                    >
                      <span className="icon-frame" aria-hidden="true">
                        <span className="icon-mic-inner">
                          <span className="icon-mic-bleed">
                            <img
                              alt=""
                              className="asset-fill"
                              src={imgMicIcon}
                              width="12.9861"
                              height="17.9861"
                            />
                          </span>
                        </span>
                      </span>
                    </button>

                    <button
                      type="submit"
                      className="search-send-btn"
                      aria-label="Send prompt"
                    >
                      <span className="icon-frame" aria-hidden="true">
                        <span className="icon-arrow-inner">
                          <span className="icon-arrow-bleed">
                            <img
                              alt=""
                              className="asset-fill"
                              src={imgArrowIcon}
                              width="14.8917"
                              height="12.225"
                            />
                          </span>
                        </span>
                      </span>
                    </button>
                  </div>
                </form>

                <div className="suggestions">
                  <p className="suggestions-title">TRY THESE</p>
                  <p className="suggestions-item">
                    Find me the best phone with 18gb ram under 32,000.
                  </p>
                </div>
              </div>
            </div>

            {/* Platform Strip — Figma node 96:99 */}
            <div className="platforms-section">
              <p className="platforms-heading">
                SHOP ACROSS YOUR FAVORITE PLATFORMS
              </p>
              <PlatformMarquee />
            </div>
          </div>

          {/* Right Preview Column — Figma node 96:467 */}
          <div className="hero-right">
            <article className="preview-card" aria-label="Research preview">
              <img
                alt="iPhone 17 Pro"
                className="preview-phone-img"
                src={imgPhoneHero}
                width={631}
                height={631}
              />

              <h2 className="preview-title">Research in seconds</h2>

              <p className="preview-quote">
                I only care about Camera, Display, Battery and value for money
                find me the best phone. Show me you’re best suggestion.
              </p>

              <div className="preview-sources">
                <div className="source-avatars" aria-hidden="true">
                  <span className="source-avatar">
                    <img alt="" src={imgSourceOne} width={12} height={12} />
                  </span>
                  <span className="source-avatar">
                    <img alt="" src={imgSourceTwo} width={12} height={12} />
                  </span>
                  <span className="source-avatar">
                    <img alt="" src={imgSourceThree} width={12} height={12} />
                  </span>
                </div>
                <span className="source-label">
                  Read 12.6k reviews, experts, the web
                </span>
              </div>

              <p className="preview-product-name">iPhone 17 Pro</p>

              <div className="rating-card">
                {RATING_ROWS.map((row) => (
                  <div className="rating-row" key={row.label}>
                    <span className="rating-label">{row.label}</span>
                    <div
                      className="rating-bars"
                      aria-label={`${row.filled} out of 5`}
                    >
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <span
                          key={idx}
                          className={`rating-bar ${idx < row.filled
                            ? `rating-bar--${row.tone}`
                            : 'rating-bar--empty'
                            }`}
                        />
                      ))}
                    </div>
                    <span className="rating-summary">{row.summary}</span>
                  </div>
                ))}
              </div>
            </article>

            <img
              alt="Slide 1 of 4"
              className="preview-dots"
              src={imgPaginationDots}
              width={72}
              height={12}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
