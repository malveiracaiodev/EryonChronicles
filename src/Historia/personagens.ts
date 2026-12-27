import type { Personagem } from './tipos'

export const personagens: Personagem[] = [
  {
    id: 'caleb',
    nome: 'Caleb',
    titulo: 'O rapaz sem passado',
    descricao:
      'Acordou nas ruínas sem memória de quem é. Quando a emoção aperta, chamas azuis envolvem suas mãos e seus olhos brilham — um poder que ele ainda não entende e que nem todo radar consegue detectar. No começo da jornada, luta com o próprio corpo: socos, esquivas e bloqueios reforçados pela aura azul.',
    imagem: 'media/personagens/caleb.svg',
    imagemAlt: 'Caleb de jaqueta preta aberta, com aura de chamas azuis ao redor do corpo',
  },
  {
    id: 'kylo-tsurugi',
    nome: 'Kylo Tsurugi',
    titulo: 'O espadachim de quimono',
    descricao:
      'Espadachim de cabelos longos, quimono azul-marinho e cachecol branco. Carrega uma katana física envolta em energia roxa e é quem tenta impedir Caleb de usar o poder antes da hora. Calmo por fora, ele sabe mais sobre esse mundo do que diz.',
    imagem: 'media/personagens/kylo-tsurugi.svg',
    imagemAlt: 'Kylo Tsurugi de quimono azul-marinho e cachecol branco, segurando sua katana',
  },
  {
    id: 'jinsal',
    nome: 'Tenente Jinsal',
    titulo: 'A mão do Governo Mundial',
    descricao:
      'Oficial do Governo Mundial, de casaco azul-claro com estrelas douradas. Concentra a própria energia num pedaço de madeira até endurecê-lo como uma clava. Para ele, quem usa poder fora do controle do Governo é uma ameaça a ser contida.',
    imagem: 'media/personagens/jinsal.svg',
    imagemAlt: 'Tenente Jinsal, homem loiro de rosto quadrado, com casaco azul-claro de oficial',
  },
  {
    id: 'garota-cabelo-azul',
    nome: 'A garota de cabelo azul',
    titulo: 'Um mistério',
    descricao:
      'Seu nome ainda é um mistério. Ela usou um poder proibido tentando recuperar a mãe — e é por isso que os soldados do Governo Mundial estão atrás dela.',
  },
]
