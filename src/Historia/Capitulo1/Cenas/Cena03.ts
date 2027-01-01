import type { Cena } from '../../tipos'

export const cena03: Cena = {
  id: 'cena-03',
  numero: 3,
  titulo: 'Rumo ao norte',
  resumo: 'Kylo decide deixar o navio e guia o veleiro de Caleb lendo o céu.',
  capa: 'media/capitulo-01/cena-03-video1-poster.svg',
  blocos: [
    {
      tipo: 'texto',
      paragrafos: [
        `Algum tempo depois, Kylo reapareceu vindo do interior do navio, puxando uma pequena caixa com rodas cheia de suprimentos. Seu olhar varria o convés constantemente. Atento. Tenso. — Precisamos sair daqui — disse ele, direto. — Vamos para o seu veleiro. É menor… e mais seguro. Caleb franziu levemente a testa. Não questionou, mas percebeu: Kylo não estava com medo do mar. Estava com medo de algo… que podia aparecer a qualquer momento. Minutos depois, os dois já estavam no veleiro. A tempestade havia passado e o céu começava a se abrir. O mar ainda se agitava levemente, mas agora eles tinham uma direção. Kylo ajustava as velas com precisão, mesmo ainda debilitado. — Norte — determinou ele. — Como você sabe? — perguntou Caleb, observando. Kylo ergueu o olhar para a lua, que brilhava entre as nuvens. — Nesse mar… você não confia em mapas. Você aprende a ler o céu… ou morre perdido nele.`,
      ],
    },
    {
      tipo: 'video',
      src: 'https://github.com/malveiracaiodev/EryonChronicles/releases/download/Cap1/1cap1cena3video1.mp4',
      poster: 'media/capitulo-01/cena-03-video1-poster.svg',
      legenda: '— Você aprende a ler o céu… ou morre perdido nele.',
    },
  ],
}

export default cena03
