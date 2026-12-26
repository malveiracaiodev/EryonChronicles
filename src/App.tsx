import './App.css'

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <header className="header">
          <a className="brand" href="#inicio">
            Eryon Chronicles
          </a>

          <nav aria-label="Navegação principal">
            <a href="#capitulos">Capítulos</a>
          </nav>
        </header>

        <div className="hero-content" id="inicio">
          <p className="eyebrow">Uma aventura fantástica</p>
          <h1>
            Eryon <span>Chronicles</span>
          </h1>
          <p className="hero-description">
            Uma jornada de descobertas em um mundo movido por Eryon.
          </p>
          <a className="primary-button" href="#capitulos">
            Entrar na história <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section
        className="chapters"
        id="capitulos"
        aria-labelledby="chapters-title"
      >
        <p className="eyebrow">A história</p>
        <h2 id="chapters-title">Capítulos</h2>

        <article className="chapter-card">
          <p className="chapter-number">Capítulo 01</p>
          <h3>O Despertar</h3>
          <p>Caleb desperta em uma ilha sem se lembrar do próprio passado.</p>
          <span className="chapter-status">Em desenvolvimento</span>
        </article>
      </section>
    </main>
  )
}

export default App
