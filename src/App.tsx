import './App.css'

const v1Features = [
  {
    number: '01',
    title: 'Plan who is coming',
    description: 'Collect availability and see who is ready to play.',
  },
  {
    number: '02',
    title: 'Keep doubles moving',
    description: 'Organize players and courts as the session unfolds.',
  },
  {
    number: '03',
    title: 'Share shuttle duty',
    description: 'Rotate contributions fairly and keep a clear history.',
  },
]

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Rotation home">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span>rotation</span>
        </a>
        <span className="header-label">BADMINTON GROUPS</span>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">LESS CHAT WRANGLING. MORE TIME ON COURT.</p>
          <h1 id="hero-title">A better rhythm for your badminton group.</h1>
          <p className="hero-copy">
            Plan sessions, organize doubles, and share shuttle contributions
            fairly. Rotation is being built around the way real groups play.
          </p>
          <div className="status-card" role="status">
            <span className="status-dot" aria-hidden="true" />
            <span>Product scope defined. App setup is underway.</span>
          </div>
        </section>

        <section className="feature-section" aria-labelledby="features-title">
          <div className="section-heading">
            <p className="eyebrow">THE FIRST RELEASE</p>
            <h2 id="features-title">From availability to the last game.</h2>
          </div>
          <div className="feature-grid">
            {v1Features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>rotation</span>
        <span>Built for better game nights.</span>
      </footer>
    </div>
  )
}

export default App
