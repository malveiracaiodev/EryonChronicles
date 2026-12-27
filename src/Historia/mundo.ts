import type { Lugar } from './tipos'

export const lugares: Lugar[] = [
  {
    id: 'ruinas-cratera',
    nome: 'As Ruínas na Cratera',
    titulo: 'Onde Caleb acordou',
    descricao:
      'Uma cidade esquecida dentro de uma imensa cratera circular, com cachoeiras descendo pelas muralhas e vinhas tomando as torres caídas. Foi aqui que Caleb abriu os olhos, sem saber quem era.',
    imagem: 'media/mundo/ruinas-cratera.svg',
    imagemAlt: 'Cidade em ruínas dentro de uma cratera com cachoeiras, com Caleb em pé no centro',
  },
  {
    id: 'bohemian',
    nome: 'Bohemian',
    titulo: 'A cidade além das ruínas',
    descricao:
      'Ruas de pedra e casas antigas sob a lua cheia. É em Bohemian, perto do bar Saquêjáh, que Caleb e Kylo encontram a garota de cabelo azul cercada por soldados — e onde o Governo Mundial mostra o rosto pela primeira vez.',
    imagem: 'media/mundo/bohemian-noite.svg',
    imagemAlt: 'Rua de paralelepípedos à noite sob lua cheia, com casas antigas de pedra',
  },
  {
    id: 'governo-mundial',
    nome: 'O Governo Mundial',
    titulo: 'Quem controla o poder',
    descricao:
      'A força que proíbe e controla o uso de magia. Seus soldados vestem uniforme azul-claro com camuflagem azul-escura e o emblema da espada e correntes, e usam radares para detectar quem desperta um poder.',
  },
]
