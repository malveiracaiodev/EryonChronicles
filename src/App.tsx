import { useEffect, useState } from 'react'
import './App.css'

const routes = {
  home: '#/',
  chapters: '#/capitulos',
  chapter: '#/capitulo/01',
  scene: '#/capitulo/01/cena/01',
}

function App() {
  const [route, setRoute] = useState(
    window.location.hash || routes.home
  )

  useEffect(() => {
    function handleNavigation() {
      setRoute(window.location.hash || routes.home)
      window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', handleNavigation)

    return () => {
      window.removeEventListener('hashchange', handleNavigation)
    }
  }, [])

  if (route === routes.scene) {
    return (
      <main className="story-page">
        <header className="story-header">
          <a className="brand" href={routes.home}>
            Eryon Chronicles
          </a>

          <a href={routes.chapter}>
            Voltar ao capítulo
          </a>
        </header>

        <article className="story-reader">
          <p className="eyebrow">Capítulo 01 · Cena 01</p>

          <h1>O Despertar</h1>

          <p className="reader-intro">
            Caleb desperta em uma ilha sem se lembrar
            do próprio passado.
          </p>

          <p className="reader-status">
            Esta cena está em desenvolvimento.
          </p>

          <nav className="reader-navigation">
            <a className="secondary-button" href={routes.chapter}>
              ← Voltar ao capítulo
            </a>
          </nav>
        </article>
      </main>
    )
  }

  if (route === routes.chapter) {
    return (
      <main className="story-page">
        <header className="story-header">
          <a className="brand" href={routes.home}>
            Eryon Chronicles
          </a>

          <a href={routes.chapters}>Capítulos</a>
        </header>

        <section className="chapter-opening">
          <div className="chapter-opening-content">
            <p className="eyebrow">Capítulo 01</p>
            <h1>O Despertar</h1>
            <p>
              Caleb desperta em uma ilha sem se lembrar
              do próprio passado.
            </p>

            <a className="primary-button" href={routes.scene}>
              Começar a leitura <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <div className="chapter-details">
          <p className="eyebrow">Neste capítulo</p>
          <h2>Cenas</h2>

          <a className="scene-link" href={routes.scene}>
            <span>Cena 01</span>
            <strong>O Despertar</strong>
            <span aria-hidden="true">→</span>
          </a>

          <a className="secondary-button" href={routes.chapters}>
            ← Todos os capítulos
          </a>
        </div>
      </main>
    )
  }

  if (route === routes.chapters) {
    return (
      <main className="story-page">
        <header className="story-header">
          <a className="brand" href={routes.home}>
            Eryon Chronicles
          </a>

          <a href={routes.home}>Início</a>
        </header>

        <section className="chapter-library">
          <p className="eyebrow">Eryon Chronicles</p>
          <h1>A história</h1>
          <p className="library-description">
            Explore os capítulos da jornada.
          </p>

          <article className="chapter-cover">
            <div className="chapter-cover-content">
              <p className="eyebrow">Capítulo 01</p>
              <h2>O Despertar</h2>
              <p>
                Caleb desperta em uma ilha sem se lembrar
                do próprio passado.
              </p>

              <a className="primary-button" href={routes.chapter}>
                Abrir capítulo <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </section>
      </main>
    )
  }

  return (
    <main>
      <section className="hero" aria-label="Apresentação">
        <header className="header">
          <a className="brand" href={routes.home}>
            Eryon Chronicles
          </a>

          <nav aria-label="Navegação principal">
            <a href={routes.chapters}>Capítulos</a>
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

          <a className="primary-button" href={routes.chapters}>
            Entrar na história <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="chapters" id="capitulos">
        <p className="eyebrow">A história</p>
        <h2>Capítulos</h2>

        <article className="chapter-card">
          <p className="chapter-number">Capítulo 01</p>
          <h3>O Despertar</h3>
          <p>
            Caleb desperta em uma ilha sem se lembrar
            do próprio passado.
          </p>

          <a className="primary-button" href={routes.chapter}>
            Abrir capítulo →
          </a>
        </article>
      </section>
    </main>
  )
}

export default App
