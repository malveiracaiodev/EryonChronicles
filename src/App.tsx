
import { useEffect, useState } from 'react'
import cap1 from './Historia/Capitulo1/Cap1'
import { cena01 } from './Historia/Capitulo1/Cenas/Cena01'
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

  // LEITOR DA CENA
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
          <p className="eyebrow">
            Capítulo {String(cap1.numero).padStart(2, '0')} · Cena 01
          </p>

          <h1>{cena01.titulo}</h1>

          <div className="reader-narrative">
            {cena01.narrativa.map((paragrafo, index) => (
              <p key={index}>{paragrafo}</p>
            ))}
          </div>

          {cena01.video && (
            <figure style={{ margin: '48px 0 32px' }}>
              <video
                controls
                playsInline
                preload="metadata"
                style={{
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                  borderRadius: '12px',
                  background: '#050811',
                }}
              >
                <source
                  src={cena01.video.src}
                  type="video/mp4"
                />

                Seu navegador não conseguiu reproduzir este vídeo.
              </video>

              <figcaption
                style={{
                  marginTop: '12px',
                  textAlign: 'center',
                  opacity: 0.7,
                  fontSize: '0.9rem',
                }}
              >
                {cena01.video.legenda}
              </figcaption>
            </figure>
          )}

          <nav className="reader-navigation">
            <a className="secondary-button" href={routes.chapter}>
              ← Voltar ao capítulo
            </a>
          </nav>
        </article>
      </main>
    )
  }

  // PÁGINA DO CAPÍTULO 1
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
            <p className="eyebrow">
              Capítulo {String(cap1.numero).padStart(2, '0')}
            </p>

            <h1>{cap1.titulo}</h1>

            <p>{cap1.descricao}</p>

            <a className="primary-button" href={routes.scene}>
              Começar a leitura <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <div className="chapter-details">
          <p className="eyebrow">Neste capítulo</p>
          <h2>Cenas</h2>

          {cap1.cenas.map((cena, index) => (
            <a
              className="scene-link"
              href={routes.scene}
              key={cena.id}
            >
              <span>
                Cena {String(index + 1).padStart(2, '0')}
              </span>

              <strong>{cena.titulo}</strong>

              <span aria-hidden="true">→</span>
            </a>
          ))}

          <a className="secondary-button" href={routes.chapters}>
            ← Todos os capítulos
          </a>
        </div>
      </main>
    )
  }

  // BIBLIOTECA DE CAPÍTULOS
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
              <p className="eyebrow">
                Capítulo {String(cap1.numero).padStart(2, '0')}
              </p>

              <h2>{cap1.titulo}</h2>

              <p>{cap1.descricao}</p>

              <a className="primary-button" href={routes.chapter}>
                Abrir capítulo <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </section>
      </main>
    )
  }

  // PÁGINA INICIAL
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
          <p className="chapter-number">
            Capítulo {String(cap1.numero).padStart(2, '0')}
          </p>

          <h3>{cap1.titulo}</h3>

          <p>{cap1.descricao}</p>

          <a className="primary-button" href={routes.chapter}>
            Abrir capítulo →
          </a>
        </article>
      </section>
    </main>
  )
}

export default App
