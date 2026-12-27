import { useEffect, useState } from 'react'
import {
  capitulos,
  encontrarCapitulo,
  encontrarCena,
  numeroFormatado,
  rotaCapitulo,
  rotaCena,
  sequenciaDeCenas,
  vizinhasNaSequencia,
} from './Historia'
import { personagens } from './Historia/personagens'
import { lugares } from './Historia/mundo'
import type { BlocoCena, Capitulo, Cena } from './Historia/tipos'
import './App.css'

const ROTAS = {
  home: '#/',
  capitulos: '#/capitulos',
  personagens: '#/personagens',
  mundo: '#/mundo',
}

const CHAVE_PROGRESSO = 'eryon-progresso'

interface Progresso {
  rota: string
  rotulo: string
}

function asset(caminho: string): string {
  if (/^https?:\/\//.test(caminho)) return caminho
  return `${import.meta.env.BASE_URL}${caminho.replace(/^\//, '')}`
}

function lerProgresso(): Progresso | null {
  try {
    const bruto = window.localStorage.getItem(CHAVE_PROGRESSO)
    if (!bruto) return null
    const progresso = JSON.parse(bruto) as Progresso
    // Só oferece continuar se a cena ainda existir na obra.
    if (!sequenciaDeCenas.some((item) => item.rota === progresso.rota)) {
      return null
    }
    return progresso
  } catch {
    return null
  }
}

function salvarProgresso(progresso: Progresso) {
  try {
    window.localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(progresso))
  } catch {
    // Sem armazenamento disponível, a leitura continua normalmente.
  }
}

function Cabecalho() {
  return (
    <header className="site-header">
      <a className="brand" href={ROTAS.home}>
        Eryon <span>Chronicles</span>
      </a>
      <nav aria-label="Navegação principal">
        <a href={ROTAS.capitulos}>Capítulos</a>
        <a href={ROTAS.personagens}>Personagens</a>
        <a href={ROTAS.mundo}>Mundo</a>
      </nav>
    </header>
  )
}

function Rodape() {
  return (
    <footer className="site-footer">
      <p className="brand">
        Eryon <span>Chronicles</span>
      </p>
      <p>Uma aventura em capítulos — texto, vídeo e um poder que desperta.</p>
      <nav aria-label="Navegação do rodapé">
        <a href={ROTAS.capitulos}>Capítulos</a>
        <a href={ROTAS.personagens}>Personagens</a>
        <a href={ROTAS.mundo}>Mundo</a>
      </nav>
    </footer>
  )
}

function Pagina({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <Cabecalho />
      <main>{children}</main>
      <Rodape />
    </div>
  )
}

function CartaoCapitulo({ capitulo }: { capitulo: Capitulo }) {
  return (
    <article className="chapter-card">
      {capitulo.capa && (
        <img
          className="chapter-card-cover"
          src={asset(capitulo.capa)}
          alt=""
          loading="lazy"
        />
      )}
      <div className="chapter-card-body">
        <p className="eyebrow">
          Capítulo {numeroFormatado(capitulo.numero)}
        </p>
        <h3>{capitulo.titulo}</h3>
        <p>{capitulo.resumo ?? capitulo.descricao}</p>
        <p className="chapter-card-meta">
          {capitulo.cenas.length}{' '}
          {capitulo.cenas.length === 1 ? 'cena' : 'cenas'}
        </p>
        <a className="primary-button" href={rotaCapitulo(capitulo)}>
          Abrir capítulo <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}

function Home() {
  const [progresso] = useState<Progresso | null>(() => lerProgresso())
  const primeiraCena = sequenciaDeCenas[0]

  return (
    <Pagina>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(4,16,34,.55), rgba(4,16,34,.25) 40%, rgba(4,16,34,.88)), url(${asset('media/home/hero.svg')})`,
        }}
        aria-label="Apresentação"
      >
        <div className="hero-content">
          <p className="eyebrow eyebrow-gold">Uma aventura em capítulos</p>
          <h1>
            Eryon <span>Chronicles</span>
          </h1>
          <p className="hero-description">
            Caleb acorda em ruínas sem lembrar do próprio nome. Nas mãos
            dele, chamas azuis que nenhum radar detecta. Lá fora, um
            Governo Mundial que caça quem desperta poder. A jornada começa
            agora — capítulo a capítulo, cena a cena.
          </p>
          <div className="hero-actions">
            {primeiraCena && (
              <a className="primary-button" href={primeiraCena.rota}>
                Começar do Capítulo 01 <span aria-hidden="true">→</span>
              </a>
            )}
            {progresso && progresso.rota !== primeiraCena?.rota && (
              <a className="ghost-button" href={progresso.rota}>
                Continuar de onde parei · {progresso.rotulo}
              </a>
            )}
            {progresso && progresso.rota === primeiraCena?.rota && (
              <a className="ghost-button" href={progresso.rota}>
                Continuar de onde parei
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-capitulos">
        <p className="eyebrow">A história</p>
        <h2 id="home-capitulos">Capítulos</h2>
        <div className="chapter-grid">
          {capitulos.map((capitulo) => (
            <CartaoCapitulo key={capitulo.id} capitulo={capitulo} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="home-personagens">
        <p className="eyebrow">Quem você vai encontrar</p>
        <h2 id="home-personagens">Personagens</h2>
        <div className="people-grid">
          {personagens
            .filter((personagem) => personagem.imagem)
            .map((personagem) => (
              <a
                key={personagem.id}
                className="person-card"
                href={ROTAS.personagens}
              >
                <img
                  src={asset(personagem.imagem!)}
                  alt={personagem.imagemAlt ?? ''}
                  loading="lazy"
                />
                <span className="person-card-name">{personagem.nome}</span>
                <span className="person-card-title">{personagem.titulo}</span>
              </a>
            ))}
        </div>
        <a className="secondary-button" href={ROTAS.personagens}>
          Conhecer os personagens <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="section" aria-labelledby="home-mundo">
        <p className="eyebrow">Onde a jornada acontece</p>
        <h2 id="home-mundo">O mundo de Eryon</h2>
        <div className="world-grid">
          {lugares
            .filter((lugar) => lugar.imagem)
            .map((lugar) => (
              <a key={lugar.id} className="world-card" href={ROTAS.mundo}>
                <img
                  src={asset(lugar.imagem!)}
                  alt={lugar.imagemAlt ?? ''}
                  loading="lazy"
                />
                <span className="world-card-name">{lugar.nome}</span>
                <span className="world-card-title">{lugar.titulo}</span>
              </a>
            ))}
        </div>
        <a className="secondary-button" href={ROTAS.mundo}>
          Explorar o mundo <span aria-hidden="true">→</span>
        </a>
      </section>
    </Pagina>
  )
}

function Biblioteca() {
  return (
    <Pagina>
      <section className="section page-top">
        <p className="eyebrow">Eryon Chronicles</p>
        <h1 className="page-title">A história</h1>
        <p className="page-lead">
          Explore os capítulos da jornada, na ordem em que foram escritos.
        </p>
        <div className="chapter-grid">
          {capitulos.map((capitulo) => (
            <CartaoCapitulo key={capitulo.id} capitulo={capitulo} />
          ))}
        </div>
      </section>
    </Pagina>
  )
}

function PaginaCapitulo({ capitulo }: { capitulo: Capitulo }) {
  const primeiraCena = capitulo.cenas[0]
  return (
    <Pagina>
      <section
        className="chapter-hero"
        style={
          capitulo.capa
            ? {
                backgroundImage: `linear-gradient(0deg, rgba(4,16,34,.94), rgba(4,16,34,.25)), url(${asset(capitulo.capa)})`,
              }
            : undefined
        }
      >
        <div className="chapter-hero-content">
          <p className="eyebrow eyebrow-gold">
            Capítulo {numeroFormatado(capitulo.numero)}
          </p>
          <h1>{capitulo.titulo}</h1>
          <p>{capitulo.resumo ?? capitulo.descricao}</p>
          {primeiraCena && (
            <a
              className="primary-button"
              href={rotaCena(capitulo, primeiraCena)}
            >
              Começar a leitura <span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="cenas-do-capitulo">
        <p className="eyebrow">Neste capítulo</p>
        <h2 id="cenas-do-capitulo">Cenas</h2>
        <div className="scene-list">
          {capitulo.cenas.map((cena) => (
            <a
              key={cena.id}
              className="scene-link"
              href={rotaCena(capitulo, cena)}
            >
              {cena.capa && (
                <img src={asset(cena.capa)} alt="" loading="lazy" />
              )}
              <span className="scene-link-text">
                <span className="scene-link-number">
                  Cena {numeroFormatado(cena.numero)}
                </span>
                <strong>{cena.titulo}</strong>
                {cena.resumo && <span>{cena.resumo}</span>}
              </span>
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
        <a className="secondary-button" href={ROTAS.capitulos}>
          ← Todos os capítulos
        </a>
      </section>
    </Pagina>
  )
}

function Bloco({ bloco }: { bloco: BlocoCena }) {
  if (bloco.tipo === 'texto') {
    return (
      <div className="reader-text">
        {bloco.paragrafos.map((paragrafo, indice) => (
          <p key={indice}>{paragrafo}</p>
        ))}
      </div>
    )
  }

  if (bloco.tipo === 'video') {
    return (
      <figure className="reader-media">
        <video
          controls
          playsInline
          preload="metadata"
          poster={bloco.poster ? asset(bloco.poster) : undefined}
        >
          <source src={asset(bloco.src)} type="video/mp4" />
          Seu navegador não conseguiu reproduzir este vídeo.
        </video>
        {bloco.legenda && <figcaption>{bloco.legenda}</figcaption>}
      </figure>
    )
  }

  return (
    <figure className="reader-media">
      <img src={asset(bloco.src)} alt={bloco.alt} loading="lazy" />
      {bloco.legenda && <figcaption>{bloco.legenda}</figcaption>}
    </figure>
  )
}

function Leitor({ capitulo, cena }: { capitulo: Capitulo; cena: Cena }) {
  const rota = rotaCena(capitulo, cena)
  const { anterior, proxima } = vizinhasNaSequencia(rota)
  const [progressoLeitura, setProgressoLeitura] = useState(0)

  useEffect(() => {
    salvarProgresso({
      rota,
      rotulo: `Capítulo ${numeroFormatado(capitulo.numero)} · Cena ${numeroFormatado(cena.numero)}`,
    })
  }, [rota, capitulo.numero, cena.numero])

  useEffect(() => {
    function atualizarProgresso() {
      const alturaTotal =
        document.documentElement.scrollHeight - window.innerHeight
      setProgressoLeitura(
        alturaTotal > 0
          ? Math.min(1, Math.max(0, window.scrollY / alturaTotal))
          : 1,
      )
    }
    atualizarProgresso()
    window.addEventListener('scroll', atualizarProgresso, { passive: true })
    window.addEventListener('resize', atualizarProgresso)
    return () => {
      window.removeEventListener('scroll', atualizarProgresso)
      window.removeEventListener('resize', atualizarProgresso)
    }
  }, [])

  return (
    <Pagina>
      <div
        className="reading-progress"
        role="progressbar"
        aria-label="Progresso de leitura da cena"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressoLeitura * 100)}
      >
        <span style={{ transform: `scaleX(${progressoLeitura})` }} />
      </div>

      <article className="reader">
        <p className="eyebrow">
          Capítulo {numeroFormatado(capitulo.numero)} · {capitulo.titulo} ·
          Cena {numeroFormatado(cena.numero)}
        </p>
        <h1>{cena.titulo}</h1>
        {cena.resumo && <p className="reader-lead">{cena.resumo}</p>}

        {cena.blocos.map((bloco, indice) => (
          <Bloco key={indice} bloco={bloco} />
        ))}

        <aside className="scene-end-card">
          {proxima ? (
            <>
              <p className="eyebrow">A jornada continua</p>
              <h2>
                Capítulo {numeroFormatado(proxima.capitulo.numero)} · Cena{' '}
                {numeroFormatado(proxima.cena.numero)} — {proxima.cena.titulo}
              </h2>
              {proxima.cena.resumo && <p>{proxima.cena.resumo}</p>}
              <a className="primary-button" href={proxima.rota}>
                Ler a próxima cena <span aria-hidden="true">→</span>
              </a>
            </>
          ) : (
            <>
              <p className="eyebrow">Fim da cena</p>
              <h2>Você chegou ao fim do que já foi publicado.</h2>
              <p>
                A próxima cena está a caminho. Enquanto isso, conheça os
                personagens e o mundo de Eryon — ou releia o capítulo desde o
                começo.
              </p>
              <div className="scene-end-actions">
                <a className="primary-button" href={ROTAS.personagens}>
                  Conhecer os personagens
                </a>
                <a className="ghost-button dark" href={ROTAS.mundo}>
                  Explorar o mundo
                </a>
              </div>
            </>
          )}
        </aside>

        <nav className="reader-navigation" aria-label="Navegação entre cenas">
          {anterior ? (
            <a className="secondary-button" href={anterior.rota}>
              ← Cena anterior
            </a>
          ) : (
            <a className="secondary-button" href={rotaCapitulo(capitulo)}>
              ← Voltar ao capítulo
            </a>
          )}
          {proxima && (
            <a className="secondary-button" href={proxima.rota}>
              Próxima cena →
            </a>
          )}
        </nav>
      </article>
    </Pagina>
  )
}

function PaginaPersonagens() {
  return (
    <Pagina>
      <section className="section page-top">
        <p className="eyebrow">Eryon Chronicles</p>
        <h1 className="page-title">Personagens</h1>
        <p className="page-lead">
          Quem carrega essa história — e quem tenta impedi-la de acontecer.
        </p>
        <div className="character-list">
          {personagens.map((personagem) => (
            <article key={personagem.id} className="character-card">
              {personagem.imagem ? (
                <img
                  src={asset(personagem.imagem)}
                  alt={personagem.imagemAlt ?? ''}
                  loading="lazy"
                />
              ) : (
                <div className="character-card-mystery" aria-hidden="true">
                  ?
                </div>
              )}
              <div className="character-card-body">
                <p className="eyebrow">{personagem.titulo}</p>
                <h2>{personagem.nome}</h2>
                <p>{personagem.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Pagina>
  )
}

function PaginaMundo() {
  return (
    <Pagina>
      <section className="section page-top">
        <p className="eyebrow">Eryon Chronicles</p>
        <h1 className="page-title">O mundo de Eryon</h1>
        <p className="page-lead">
          Ruínas, cidades antigas e um governo que decide quem pode ter poder.
        </p>
        <div className="place-list">
          {lugares.map((lugar) => (
            <article key={lugar.id} className="place-card">
              {lugar.imagem && (
                <img
                  src={asset(lugar.imagem)}
                  alt={lugar.imagemAlt ?? ''}
                  loading="lazy"
                />
              )}
              <div className="place-card-body">
                <p className="eyebrow">{lugar.titulo}</p>
                <h2>{lugar.nome}</h2>
                <p>{lugar.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Pagina>
  )
}

function NaoEncontrado() {
  return (
    <Pagina>
      <section className="section page-top not-found">
        <p className="eyebrow">Eryon Chronicles</p>
        <h1 className="page-title">Essa página ainda não existe.</h1>
        <p className="page-lead">
          Talvez a cena que você procura ainda não tenha sido publicada.
        </p>
        <a className="primary-button" href={ROTAS.capitulos}>
          Ver os capítulos <span aria-hidden="true">→</span>
        </a>
      </section>
    </Pagina>
  )
}

function App() {
  const [rota, setRota] = useState(window.location.hash || ROTAS.home)

  useEffect(() => {
    function aoNavegar() {
      setRota(window.location.hash || ROTAS.home)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', aoNavegar)
    return () => window.removeEventListener('hashchange', aoNavegar)
  }, [])

  if (rota === ROTAS.home || rota === '#') return <Home />
  if (rota === ROTAS.capitulos) return <Biblioteca />
  if (rota === ROTAS.personagens) return <PaginaPersonagens />
  if (rota === ROTAS.mundo) return <PaginaMundo />

  const cenaMatch = rota.match(/^#\/capitulo\/(\d+)\/cena\/(\d+)$/)
  if (cenaMatch) {
    const capitulo = encontrarCapitulo(Number(cenaMatch[1]))
    const cena = capitulo && encontrarCena(capitulo, Number(cenaMatch[2]))
    if (capitulo && cena) return <Leitor capitulo={capitulo} cena={cena} />
    return <NaoEncontrado />
  }

  const capituloMatch = rota.match(/^#\/capitulo\/(\d+)$/)
  if (capituloMatch) {
    const capitulo = encontrarCapitulo(Number(capituloMatch[1]))
    if (capitulo) return <PaginaCapitulo capitulo={capitulo} />
    return <NaoEncontrado />
  }

  return <NaoEncontrado />
}

export default App
