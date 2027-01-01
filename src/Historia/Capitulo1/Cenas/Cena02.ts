import type { Cena } from '../../tipos'

export const cena02: Cena = {
  id: 'cena-02',
  numero: 2,
  titulo: 'O rapaz no convés',
  resumo: 'A bordo do navio abandonado, Caleb encontra um rapaz ferido que ainda empunha sua katana.',
  capa: 'media/capitulo-01/cena-02-gen3-video1-poster.svg',
  blocos: [
    {
      tipo: 'texto',
      paragrafos: [
        `Ao se aproximar do corpo ao chão, ele viu um rapaz completamente ensanguentado, com as vestes rasgadas e uma katana velha empunhada na mão esquerda. — Só um? — o rapaz disse, tossindo sangue. — Se queriam me matar, deviam ter mandado um esquadrão inteiro. Ele apontou a lâmina trêmula diretamente para o rosto de Caleb. — Te matar? Eu nem sei quem você é. E, nessas condições, você não conseguiria enfrentar ninguém — retrucou Caleb, frio.`,
      ],
    },
    {
      tipo: 'video',
      src: 'https://github.com/malveiracaiodev/EryonChronicles/releases/download/Cap1/1cap1cena2gen3video1.mp4',
      poster: 'media/capitulo-01/cena-02-gen3-video1-poster.svg',
      legenda: '— Se queriam me matar, deviam ter mandado um esquadrão inteiro.',
    },
  ],
}

export default cena02
