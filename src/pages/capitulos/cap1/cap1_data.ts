import type { ChapterData, SceneBlock, SceneData } from "../../../data/scene_types";

const BASE_RELEASE_URL =
    "https://github.com/malveiracaiodev/EryonChronicles/releases/download/Cap1Videos";

const cap1Cena1Blocks: SceneBlock[] = [
    {
        id: "cap1-cena1-texto-1",
        type: "text",
        paragraphs: [
            "O silêncio era absoluto. Apenas o som distante do vento ecoava entre as ruínas. Caleb abriu os olhos lentamente, piscando contra a luz dourada do sol que atravessava as frestas das muralhas quebradas. O chão frio e coberto de poeira o recebia como se fosse parte dele. Por um instante, não soube se estava vivo ou sonhando.",
            "Com esforço, ergueu-se. Seus olhos vagaram pelo cenário: uma cidade esquecida, tomada por vinhas grossas que se entrelaçam nas paredes rachadas e nas torres desmoronadas. O tempo parecia ter parado ali. Nenhum som de passos, nenhum sinal de vida. Apenas abandono."
        ]
    },
    {
        id: "cap1-cena1-video-1",
        type: "video",
        sceneLabel: "Vídeo 1",
        title: "O Despertar nas Ruínas",
        src: `${BASE_RELEASE_URL}/cap1cena1video1.mp4`,
        caption: "Cena 1 — Vídeo 1."
    },
    {
        id: "cap1-cena1-texto-2",
        type: "text",
        paragraphs: [
            "Ao se levantar por completo, sentiu o peso da solidão. O horizonte revelava uma muralha natural, uma montanha alta e circular que aprisionava aquele lugar como se fosse uma cratera. Era como se o mundo tivesse empurrado a cidade para baixo, condenando-a ao esquecimento."
        ]
    },
    {
        id: "cap1-cena1-video-2",
        type: "video",
        sceneLabel: "Vídeo 2",
        title: "A Cratera e a Solidão",
        src: `${BASE_RELEASE_URL}/cap1cena1video2.mp4`,
        caption: "Cena 1 — Vídeo 2."
    },
    {
        id: "cap1-cena1-texto-3",
        type: "text",
        paragraphs: [
            "De repente, um calor percorreu sua mão esquerda. Caleb olhou e viu que ela ardia em chamas — um fogo azul profundo, vivo e pulsante. Seus olhos também brilhavam como as chamas, o estranho era que não o machucava. Pelo contrário, parecia parte de seu corpo, como se tivesse nascido com aquilo. O fogo refletia nas pedras quebradas, iluminando o cenário com uma luz sobrenatural. Caleb recuou, assustado, mas ao mesmo tempo sentiu uma estranha familiaridade."
        ]
    },
    {
        id: "cap1-cena1-video-3",
        type: "video",
        sceneLabel: "Vídeo 3",
        title: "As Chamas Azuis",
        src: `${BASE_RELEASE_URL}/cap1cena1video3.mp4`,
        caption: "Cena 1 — Vídeo 3."
    },
    {
        id: "cap1-cena1-texto-4",
        type: "text",
        paragraphs: [
            "Intrigado, caminhou pelas ruas cobertas de raízes e destroços. Cada passo ecoava como se fosse o primeiro som em séculos. Ao chegar ao pé da montanha, notou que sua base era reta, como se o chão da cidade tivesse sido arrancado e empurrado para baixo por uma força colossal. Usando as vinhas que desciam pelas encostas, escalou até o topo."
        ]
    },
    {
        id: "cap1-cena1-video-4",
        type: "video",
        sceneLabel: "Vídeo 4",
        title: "Escalando a Muralha da Cratera",
        src: `${BASE_RELEASE_URL}/cap1cena1video4.mp4`,
        caption: "Cena 1 — Vídeo 4."
    },
    {
        id: "cap1-cena1-texto-5",
        type: "text",
        paragraphs: [
            "Lá, o mundo se abriu diante de seus olhos: o oceano infinito se estendia até onde a vista alcançava. Ao olhar para trás, Caleb viu a cidade como uma imensa cratera redonda, separada do restante da terra. Um mundo dentro de outro mundo.",
            "Seguindo adiante, seus passos o levaram até a costa. A praia estava coberta por embarcações abandonadas, carcaças de navios destruídos pelo tempo e pelas ondas. Em um pedaço de destroço, ele avistou um símbolo coberto por sujeira e ferrugem. Ao limpar a marca e vê-la claramente, uma estranha sensação de agonia e tristeza o atingiu. Ele não sabia o motivo, mas aquele aperto no peito acendeu uma vontade imensa de descobrir o que aquilo significava. Uma necessidade de recuperar sua memória."
        ]
    },
    {
        id: "cap1-cena1-video-5",
        type: "video",
        sceneLabel: "Vídeo 5",
        title: "O Oceano e o Símbolo na Costa",
        src: `${BASE_RELEASE_URL}/cap1cena1video5.mp4`,
        caption: "Cena 1 — Vídeo 5."
    },
    {
        id: "cap1-cena1-texto-6",
        type: "text",
        paragraphs: [
            "Caminhando mais à frente na praia, ele viu um pequeno veleiro, ainda boiando, preso a algumas ferragens dos navios destruídos. O barco era pequeno, mas resistente o suficiente para uma viagem curta. Caleb removeu as ferragens, empurrou o veleiro para o mar e abriu as velas. O veleiro começou a navegar. Ao olhar para o horizonte, Caleb viu uma tempestade massiva se aproximando. Ele não tinha nada a perder. Continuou em frente. No oceano profundo, a tempestade desabou. As ondas ficaram mais fortes, mas o pequeno veleiro demonstrou uma resistência inacreditável, cortando a água firme, como se estivesse determinado a cumprir sua missão. A tempestade não dava trégua, mas Caleb recusava-se a recuar."
        ]
    },
    {
        id: "cap1-cena1-video-6",
        type: "video",
        sceneLabel: "Vídeo 6",
        title: "A Tempestade no Oceano Profundo",
        src: `${BASE_RELEASE_URL}/cap1cena1video6.mp4`,
        caption: "Cena 1 — Vídeo 6."
    }
];

const cap1Cena2Blocks: SceneBlock[] = [
    {
        id: "cap1-cena2-texto-1",
        type: "text",
        paragraphs: [
            "Foi então que, através da cortina de chuva no horizonte, ele avistou uma sombra colossal no oceano. Um enorme navio de guerra, completamente imóvel, sendo apenas levado pela correnteza."
        ]
    },
    {
        id: "cap1-cena2-video-1",
        type: "video",
        sceneLabel: "Vídeo 1",
        title: "A Sombra no Horizonte",
        src: `${BASE_RELEASE_URL}/cap1cena2video1.mp4`,
        caption: "Cena 2 — Vídeo 1."
    },
    {
        id: "cap1-cena2-texto-2",
        type: "text",
        paragraphs: [
            "Apreensivo, Caleb aproximou-se. Não havia sinal de movimento ou vida. Ele prendeu seu veleiro às correntes do grande navio e subiu a bordo."
        ]
    },
    {
        id: "cap1-cena2-video-2",
        type: "video",
        sceneLabel: "Vídeo 2",
        title: "Subindo a Bordo",
        src: `${BASE_RELEASE_URL}/cap1cena2video2.mp4`,
        caption: "Cena 2 — Vídeo 2."
    },
    {
        id: "cap1-cena2-texto-3",
        type: "text",
        paragraphs: [
            "O convés estava completamente abandonado, exceto por uma coisa: um corpo jogado ao chão, próximo ao mastro principal. Caleb caminhou até ali, mas seus olhos travaram no alto. Entalhado no mastro, estava o mesmo símbolo que encontrara nas ferragens da ilha onde acordou. — Não pode ser coincidência... — resmungou."
        ]
    },
    {
        id: "cap1-cena2-video-3",
        type: "video",
        sceneLabel: "Vídeo 3",
        title: "O Símbolo no Mastro",
        src: `${BASE_RELEASE_URL}/cap1cena2video3.mp4`,
        caption: "Cena 2 — Vídeo 3."
    },
    {
        id: "cap1-cena2-texto-4",
        type: "text",
        paragraphs: [
            "Ao se aproximar do corpo ao chão, ele viu um rapaz completamente ensanguentado, com as vestes rasgadas e uma katana velha empunhada na mão esquerda. — Só um? — o rapaz disse, tossindo sangue. — Se queriam me matar, deviam ter mandado um esquadrão inteiro. Ele apontou a lâmina trêmula diretamente para o rosto de Caleb. — Te matar? Eu nem sei quem você é. E, nessas condições, você não conseguiria enfrentar ninguém — retrucou Caleb, frio."
        ]
    },
    {
        id: "cap1-cena2-video-4",
        type: "video",
        sceneLabel: "Vídeo 4",
        title: "O Rapaz da Katana",
        src: `${BASE_RELEASE_URL}/cap1cena2video4.mp4`,
        caption: "Cena 2 — Vídeo 4."
    },
    {
        id: "cap1-cena2-texto-5",
        type: "text",
        paragraphs: [
            "Você... não é um deles? — o rapaz perguntou, fazendo um esforço colossal. — Não sei de quem você está falando, mas se continuar se mexendo, vai morrer — Caleb disse, receoso. — Fique quieto enquanto eu procuro alguma coisa para te ajudar. Mesmo sem conhecer o estranho, Caleb sentiu uma vontade inexplicável de ajudá-lo. Uma sensação de confiança que ele não sabia explicar."
        ]
    },
    {
        id: "cap1-cena2-video-5",
        type: "video",
        sceneLabel: "Vídeo 5",
        title: "Uma Confiança Inexplicável",
        src: `${BASE_RELEASE_URL}/cap1cena2video5.mp4`,
        caption: "Cena 2 — Vídeo 5."
    },
    {
        id: "cap1-cena2-texto-6",
        type: "text",
        paragraphs: [
            "A porta principal cedeu com um rangido baixo. Caleb entrou. O contraste foi imediato. Se do lado de fora o navio parecia abandonado e morto… ali dentro tudo estava em ordem. Limpo. Organizado de forma quase obsessiva. Como se alguém ainda cuidasse daquele lugar. Ou tivesse cuidado… até pouco tempo atrás. Ele avançou devagar, os olhos atentos a cada detalhe. Uma estante ocupava parte da parede, repleta de livros perfeitamente alinhados. Nenhum fora do lugar. Nenhum coberto de poeira. Exceto um. Um único livro destoava de todo o resto. Velho. Surrado. Desgastado pelo tempo. Caleb se aproximou. Hesitou por um segundo… e o pegou. Ao tocá-lo, uma sensação estranha percorreu seu corpo. Não era dor, nem calor. Era… familiaridade. Como se aquilo tivesse alguma ligação com o seu passado. Ele franziu a testa, confuso, mas não tinha tempo a perder. Guardou o livro junto ao corpo e continuou."
        ]
    },
    {
        id: "cap1-cena2-video-6",
        type: "video",
        sceneLabel: "Vídeo 6",
        title: "O Interior Impecável e o Livro Velho",
        src: `${BASE_RELEASE_URL}/cap1cena2video6.mp4`,
        caption: "Cena 2 — Vídeo 6."
    },
    {
        id: "cap1-cena2-texto-7",
        type: "text",
        paragraphs: [
            "Ainda nos corredores do navio, a primeira porta se abriu com facilidade: um dormitório. Oito camas alinhadas com precisão militar. Lençóis esticados. Nenhuma marca de uso recente, nenhum sinal de pressa. Tudo perfeito demais. Caleb caminhou entre elas, observando. Nada. Nenhum remédio, nenhuma pista. Aquela organização impecável começava a incomodá-lo. Ele saiu e parou diante da segunda porta. Dessa vez, hesitou. Algo ali dentro parecia diferente. Mais pesado. Mesmo sem entender o porquê, seu corpo reagia àquela atmosfera. Ainda assim, ele a abriu. O impacto foi imediato: Armas. De todos os tipos. Espadas, lanças, lâminas curtas… todas polidas, afiadas, prontas para o combate. Dispostas com um cuidado cirúrgico, como se cada uma tivesse seu lugar exato. Ferramentas de manutenção estavam espalhadas ao redor, também organizadas. Aquilo não era um simples navio mercantil. Era um arsenal. O olhar de Caleb percorreu o ambiente até parar em uma mesa central. Sobre ela, repousava uma pequena caixa marcada com um símbolo medicinal conhecido. Ele se aproximou rapidamente e a abriu. Bandagens, frascos e instrumentos básicos. Um kit de primeiros socorros. Sem perder mais tempo, Caleb pegou o kit e saiu. Seus passos agora eram mais rápidos, mais firmes. Mas, ao atravessar o corredor de volta, ele teve a estranha sensação de que não estava sozinho. Como se algo o observasse diretamente das sombras. Ele ignorou. Por enquanto."
        ]
    },
    {
        id: "cap1-cena2-video-7",
        type: "video",
        sceneLabel: "Vídeo 7",
        title: "Dormitório, Arsenal e as Sombras",
        src: `${BASE_RELEASE_URL}/cap1cena2video7.mp4`,
        caption: "Cena 2 — Vídeo 7."
    },
    {
        id: "cap1-cena2-texto-8",
        type: "text",
        paragraphs: [
            "Ao retornar ao convés, a tempestade ainda rugia violentamente ao redor do navio. O rapaz continuava caído no chão, imóvel, mas consciente. Esperando. Caleb se aproximou, ajoelhando-se ao lado dele. Sem dizer nada, começou a abrir o kit. Suas mãos se moviam com cuidado, quase que instintivamente, como se já tivesse feito aquilo centenas de vezes, mesmo sem memórias. O rapaz observava em silêncio, com os olhos semicerrados, mas atentos."
        ]
    },
    {
        id: "cap1-cena2-video-8",
        type: "video",
        sceneLabel: "Vídeo 8",
        title: "Retorno ao Convés e Primeiros Socorros",
        src: `${BASE_RELEASE_URL}/cap1cena2video8.mp4`,
        caption: "Cena 2 — Vídeo 8."
    },
    {
        id: "cap1-cena2-texto-9",
        type: "text",
        paragraphs: [
            "O rapaz de uniforme azul se sentou e disse: Me chamo Kylo Tsurugi.",
            "Caleb então respondeu: Me chamo Caleb, e é tudo que me lembro.",
            "— Você não se lembra de nada? — Kylo perguntou.",
            "— Acordei há pouco numa ilha em ruínas, achei aquele veleiro e saí para o mar em busca de respostas... — Disse Caleb.",
            "— Que loucura, nesse mar existem monstros gigantescos, como você chegou no meio do oceano sem ser engolido? — Disse Kylo em tom de brincadeira.",
            "— Não faço ideia, mas preciso descobrir quem eu sou. — Respondeu Caleb risonho."
        ]
    },
    {
        id: "cap1-cena2-video-9",
        type: "video",
        sceneLabel: "Vídeo 9",
        title: "Kylo Tsurugi e o Mar de Monstros",
        src: `${BASE_RELEASE_URL}/cap1cena2video9.mp4`,
        caption: "Cena 2 — Vídeo 9."
    }
];

const cap1Cena3Blocks: SceneBlock[] = [
    {
        id: "cap1-cena3-texto-1",
        type: "text",
        paragraphs: [
            "Algum tempo depois, Kylo reapareceu vindo do interior do navio, puxando uma pequena caixa com rodas cheia de suprimentos. Seu olhar varria o convés constantemente. Atento. Tenso. — Precisamos sair daqui — disse ele, direto. — Vamos para o seu veleiro. É menor… e mais seguro. Caleb franziu levemente a testa. Não questionou, mas percebeu: Kylo não estava com medo do mar. Estava com medo de algo… que podia aparecer a qualquer momento. Minutos depois, os dois já estavam no veleiro. A tempestade havia passado e o céu começava a se abrir. O mar ainda se agitava levemente, mas agora eles tinham uma direção. Kylo ajustava as velas com precisão, mesmo ainda debilitado. — Norte — determinou ele. — Como você sabe? — perguntou Caleb, observando. Kylo ergueu o olhar para a lua, que brilhava entre as nuvens. — Nesse mar… você não confia em mapas. Você aprende a ler o céu… ou morre perdido nele."
        ]
    },
    {
        id: "cap1-cena3-video-1",
        type: "video",
        sceneLabel: "Vídeo 1",
        title: "Rumo ao Norte Sob a Lua",
        src: `${BASE_RELEASE_URL}/cap1cena3video1.mp4`,
        caption: "Cena 3 — Vídeo 1."
    },
    {
        id: "cap1-cena3-texto-2",
        type: "text",
        paragraphs: [
            "Em meio a conversa, os dois sentiram no ar uma sensação estranha, um aperto, como uma pressão que os fez ficarem apreensivos.",
            "De repente, com um rugido ensurdecedor, uma onda colossal se ergueu, revelando um enorme dragão roxo, com as escamas brilhantes refletindo a luz fraca do céu. Seus olhos faiscavam com fúria. Kylo então sacou a sua katana e gritou para Caleb: \"Prepare-se!\". Mas, ao olhar para Caleb, viu algo que o deixou perplexo. As mãos de Caleb estavam em volta das chamas azuis, elas estavam tensas e aumentavam cada vez mais."
        ]
    },
    {
        id: "cap1-cena3-video-2",
        type: "video",
        sceneLabel: "Vídeo 2",
        title: "O Dragão Roxo e as Chamas Azuis",
        src: `${BASE_RELEASE_URL}/cap1cena3video2.mp4`,
        caption: "Cena 3 — Vídeo 2."
    },
    {
        id: "cap1-cena3-texto-3",
        type: "text",
        paragraphs: [
            "E então o dragão olhou para eles e questionou: \"Estão em busca do meu poder, meros mortais?\". E então os três ficaram em silêncio por um momento, até que Caleb disse: \"Não estou atrás de poder, só quero saber quem eu sou\". Kylo então deixou sua posição de batalha e baixou sua katana. \"Nós não estamos atrás de poder, nós estamos atrás da liberdade, porque um mundo sem liberdade está numa falsa paz. Quero libertar o povo desse governo totalitário\"."
        ]
    },
    {
        id: "cap1-cena3-video-3",
        type: "video",
        sceneLabel: "Vídeo 3",
        title: "A Resposta Sob o Olhar do Dragão",
        src: `${BASE_RELEASE_URL}/cap1cena3video3.mp4`,
        caption: "Cena 3 — Vídeo 3."
    },
    {
        id: "cap1-cena3-texto-4",
        type: "text",
        paragraphs: [
            "Então o dragão olhou bem para Caleb e depois olhou para as mãos dele, que estavam em chamas, e disse: \"É incrível como nós tenhamos nos encontrado tão cedo, Fragmento Ômega Azul. Vejo que realmente não estão atrás do meu poder, mas lhe digo que o destino de vocês está em meio a um turbilhão de bagunça\". Riu o dragão. Depois o dragão voltou para o mar, mergulhou e desapareceu."
        ]
    },
    {
        id: "cap1-cena3-video-4",
        type: "video",
        sceneLabel: "Vídeo 4",
        title: "Fragmento Ômega Azul",
        src: `${BASE_RELEASE_URL}/cap1cena3video4.mp4`,
        caption: "Cena 3 — Vídeo 4."
    },
    {
        id: "cap1-cena3-texto-5",
        type: "text",
        paragraphs: [
            "— Como...? — murmurou Kylo, atônito. — Fragmento ômega azul? — Eu não sei... foi impulsivo... — respondeu Caleb, confuso. As chamas voltaram a envolver suas mãos, dançando como se tivessem vontade própria. Kylo, empolgado, tirou do bolso um objeto estranho, parecido com uma bússola. — E nem aparece no radar... — disse, animado."
        ]
    },
    {
        id: "cap1-cena3-video-5",
        type: "video",
        sceneLabel: "Vídeo 5",
        title: "Fora do Radar",
        src: `${BASE_RELEASE_URL}/cap1cena3video5.mp4`,
        caption: "Cena 3 — Vídeo 5."
    },
    {
        id: "cap1-cena3-texto-6",
        type: "text",
        paragraphs: [
            "— Radar? — Caleb franziu o cenho. — Isso detecta o uso de poder não autorizado. Deveria mostrar sua marca registrada pelo selo e indicar sua localização. Mas você não aparece. — Kylo sorriu, quase incrédulo."
        ]
    },
    {
        id: "cap1-cena3-video-6",
        type: "video",
        sceneLabel: "Vídeo 6",
        title: "Sem Selo no Radar",
        src: `${BASE_RELEASE_URL}/cap1cena3video6.mp4`,
        caption: "Cena 3 — Vídeo 6."
    },
    {
        id: "cap1-cena3-texto-7",
        type: "text",
        paragraphs: [
            "— Você pode ser nossa arma secreta! Caleb se afastou, perturbado pelas revelações. Kylo, por outro lado, não conseguia esconder o entusiasmo. O tempo começou a se abrir, revelando o pôr do sol alaranjado atrás das nuvens. Caleb lembrou do livro que havia pego na biblioteca e o abriu. Na capa lia-se: “Contos de uma liberdade perdida”. Logo abaixo, um rabisco dizia: “Não há paz sem liberdade.”"
        ]
    },
    {
        id: "cap1-cena3-video-7",
        type: "video",
        sceneLabel: "Vídeo 7",
        title: "Contos de uma Liberdade Perdida",
        src: `${BASE_RELEASE_URL}/cap1cena3video7.mp4`,
        caption: "Cena 3 — Vídeo 7."
    },
    {
        id: "cap1-cena3-texto-8",
        type: "text",
        paragraphs: [
            "O livro narrava histórias de um mundo onde cada país tinha suas próprias leis, mas a liberdade era maior e a paz verdadeira. Onde havia luz, surgiam trevas; e onde havia trevas, a luz podia nascer para iluminar o mundo. Caleb fechou o livro, pensativo. — Talvez se eu trilhar esse caminho, possa encontrar alguma resposta... — murmurou."
        ]
    },
    {
        id: "cap1-cena3-video-8",
        type: "video",
        sceneLabel: "Vídeo 8",
        title: "Luz, Trevas e o Caminho das Respostas",
        src: `${BASE_RELEASE_URL}/cap1cena3video8.mp4`,
        caption: "Cena 3 — Vídeo 8."
    }
];

const cap1Cena4Blocks: SceneBlock[] = [
    {
        id: "cap1-cena4-texto-1",
        type: "text",
        paragraphs: [
            "Caleb encarou Kylo por um instante, pensativo. O silêncio durou pouco. — Você achou que eu queria te matar — pontuou Caleb. — Estava esperando alguém? Kylo não respondeu de imediato. Seus olhos se perderam no horizonte. — …Eu estava sendo caçado. Eu era um soldado. E traí o governo mundial. Caleb franziu a testa. — Governo… mundial? A confusão em sua voz era genuína. Kylo virou o rosto lentamente, analisando-o com ainda mais atenção. — Quem é você…? De onde você veio? Caleb soltou um leve riso sem graça, levando a mão à nuca com um olhar distante. — Queria saber te responder. Eu acordei… numa cidade em ruínas. Sem memória. Sem passado. Só com um nome: Caleb. O vento soprou mais forte, esticando as velas. Kylo permaneceu em silêncio por alguns segundos antes de voltar a falar. — O mundo… não é como deveria ser. Existe um governo que controla tudo: cidades, pessoas, informação… e poder."
        ]
    },
    {
        id: "cap1-cena4-video-1",
        type: "video",
        sceneLabel: "Vídeo 1",
        title: "O Ex-Soldado e o Governo Mundial",
        src: `${BASE_RELEASE_URL}/cap1cena4video1.mp4`,
        caption: "Cena 4 — Vídeo 1."
    },
    {
        id: "cap1-cena4-texto-2",
        type: "text",
        paragraphs: [
            "Qualquer coisa que fuja do normal, qualquer energia ou habilidade… é proibida. Pessoas como você… são caçadas. O clima mudou, tornando-se mais pesado, mais real. — Primeiro, eles tentam recrutar. Dizem que é “para manter a ordem”. Se você aceita, vira uma ferramenta. Se recusa… vira um alvo. Caleb fechou levemente a mão. As chamas azuis surgiram por um único segundo e desapareceram. Kylo respirou fundo. — Eu não concordei com isso. O mundo não precisa de controle absoluto; precisa de escolha. Se alguém nasce com um poder como o seu… então tem o direito de usá-lo."
        ]
    },
    {
        id: "cap1-cena4-video-2",
        type: "video",
        sceneLabel: "Vídeo 2",
        title: "Ferramenta ou Alvo",
        src: `${BASE_RELEASE_URL}/cap1cena4video2.mp4`,
        caption: "Cena 4 — Vídeo 2."
    },
    {
        id: "cap1-cena4-texto-3",
        type: "text",
        paragraphs: [
            "Navegaram por mais algumas horas. A noite estava fria, mas as chamas azuis de Caleb aqueciam o convés do veleiro. O mar parecia mais calmo, como se tivesse aceitado a presença deles.",
            "Quase ao amanhecer, avistaram um cais simples, mas movimentado. Pescadores gritavam, cordas se arrastavam pelo chão, e o cheiro de sal e peixe impregnava o ar. A cidade não era grande, o que era bom para quem não queria chamar atenção.",
            "Kylo apontou para o porto. — Ali está o porto de Captur, o porto mais próximo da cidade de Bohemian. Não é uma cidade muito grande, mas há uma base do governo mundial que é pequena e pode ser útil para conseguirmos alguma informação. — Disse Kylo."
        ]
    },
    {
        id: "cap1-cena4-video-3",
        type: "video",
        sceneLabel: "Vídeo 3",
        title: "O Porto de Captur",
        src: `${BASE_RELEASE_URL}/cap1cena4video3.mp4`,
        caption: "Cena 4 — Vídeo 3."
    },
    {
        id: "cap1-cena4-texto-4",
        type: "text",
        paragraphs: [
            "Mas não foi o que eles esperavam. Eles não foram recebidos muito amigavelmente. Alguns se aproximaram com lanças e então apareceu o chefe dos pescadores."
        ]
    },
    {
        id: "cap1-cena4-video-4",
        type: "video",
        sceneLabel: "Vídeo 4",
        title: "Lanças no Cais",
        src: `${BASE_RELEASE_URL}/cap1cena4video4.mp4`,
        caption: "Cena 4 — Vídeo 4."
    },
    {
        id: "cap1-cena4-texto-5",
        type: "text",
        paragraphs: [
            "O prefeito então olhou para as roupas de Kylo e percebeu que ele era do governo e disse: — O que você quer aqui, militarzinho? Nós já pagamos os nossos impostos esse mês.",
            "E então Kylo respondeu: — Eu não estou aqui em nome do governo. Na verdade, estou desertando. Nós dois somos contra esse governo totalitário. Só viemos aqui porque era a cidade mais próxima para sairmos do oceano."
        ]
    },
    {
        id: "cap1-cena4-video-5",
        type: "video",
        sceneLabel: "Vídeo 5",
        title: "A Deserção de Kylo",
        src: `${BASE_RELEASE_URL}/cap1cena4video5.mp4`,
        caption: "Cena 4 — Vídeo 5."
    },
    {
        id: "cap1-cena4-texto-6",
        type: "text",
        paragraphs: [
            "De repente, a face do prefeito mudou; ele mandou que os pescadores que estavam armados com lanças se acalmassem e levou Caleb e Kylo para sua casa."
        ]
    },
    {
        id: "cap1-cena4-video-6",
        type: "video",
        sceneLabel: "Vídeo 6",
        title: "Abrigo em Captur",
        src: `${BASE_RELEASE_URL}/cap1cena4video6.mp4`,
        caption: "Cena 4 — Vídeo 6."
    },
    {
        id: "cap1-cena4-texto-7",
        type: "text",
        paragraphs: [
            "A estalagem era simples, mas aconchegante. Caleb observou as paredes e notou um quadro de avisos com panfletos do governo. O símbolo estampado era o mesmo que vira nas velas do navio onde encontrara Kylo: ameaçador, transmitindo a mensagem de “crime e punição”."
        ]
    },
    {
        id: "cap1-cena4-video-7",
        type: "video",
        sceneLabel: "Vídeo 7",
        title: "Crime e Punição",
        src: `${BASE_RELEASE_URL}/cap1cena4video7.mp4`,
        caption: "Cena 4 — Vídeo 7."
    },
    {
        id: "cap1-cena4-texto-8",
        type: "text",
        paragraphs: [
            "O chefe voltou com novas roupas para Caleb e Kylo. Eles viram uma sombra espiando por uma porta, mas ignoraram. Eles trocaram de roupa e se prepararam para partir."
        ]
    },
    {
        id: "cap1-cena4-video-8",
        type: "video",
        sceneLabel: "Vídeo 8",
        title: "Novas Vestes e a Sombra",
        src: `${BASE_RELEASE_URL}/cap1cena4video8.mp4`,
        caption: "Cena 4 — Vídeo 8."
    },
    {
        id: "cap1-cena4-texto-9",
        type: "text",
        paragraphs: [
            "Após vestirem roupas novas, despediram-se e seguiram em direção à cidade central.",
            "— Sigam reto por ali. Em cerca de quarenta minutos chegarão à cidade central — disse o assistente do prefeito, acenando.",
            "— Até mais, obrigado! — respondeu Kylo.",
            "Enquanto caminhavam, Caleb avistou uma pequena montanha com uma casa solitária no topo. Na varanda, um velho os observava em silêncio. Caleb sentiu um impulso inexplicável de subir até lá."
        ]
    },
    {
        id: "cap1-cena4-video-9",
        type: "video",
        sceneLabel: "Vídeo 9",
        title: "A Casa no Topo da Montanha",
        src: `${BASE_RELEASE_URL}/cap1cena4video9.mp4`,
        caption: "Cena 4 — Vídeo 9."
    },
    {
        id: "cap1-cena4-texto-10",
        type: "text",
        paragraphs: [
            "— Você quer ir ou vai esperar aqui embaixo? — perguntou Caleb.",
            "— Tá brincando, né? — Kylo riu. — Um velhote assustador numa casinha em cima da montanha? É claro que eu também vou.",
            "Subiram a escadaria estreita até o topo. O velho os recebeu com voz áspera:",
            "— O que vocês querem aqui?",
            "— Fiquei curioso... acredito que algo me trouxe até aqui — disse Caleb, angustiado.",
            "— Vocês não são daqui, não é? — perguntou o velho, agora mais calmo.",
            "— Não — responderam os dois juntos."
        ]
    },
    {
        id: "cap1-cena4-video-10",
        type: "video",
        sceneLabel: "Vídeo 10",
        title: "A Escadaria e o Encontro",
        src: `${BASE_RELEASE_URL}/cap1cena4video10.mp4`,
        caption: "Cena 4 — Vídeo 10."
    },
    {
        id: "cap1-cena4-texto-11",
        type: "text",
        paragraphs: [
            "O velho sorriu, como quem confirma uma suspeita antiga.",
            "— Ah, entendi. Venham, vamos conversar lá dentro. Estive esperando por vocês há muitos anos.",
            "A casa de madeira rangia sob seus pés, cheirava a velhice e poeira. Sentaram-se à mesa, onde o velho lhes serviu uma refeição simples."
        ]
    },
    {
        id: "cap1-cena4-video-11",
        type: "video",
        sceneLabel: "Vídeo 11",
        title: "À Mesa na Casa de Madeira",
        src: `${BASE_RELEASE_URL}/cap1cena4video11.mp4`,
        caption: "Cena 4 — Vídeo 11."
    },
    {
        id: "cap1-cena4-texto-12",
        type: "text",
        paragraphs: [
            "Então, com voz grave, apresentou-se:",
            "— Eu sou Argo Stormhold, o último da minha família. Ninguém nesta época me conhece... e sou muito mais velho do que pareço ser.",
            "— Quantos anos você tem? — perguntou Kylo.",
            "— Isso não importa. O que importa agora é o caminho que vocês estão decidindo trilhar e as dúvidas que carregam no coração."
        ]
    },
    {
        id: "cap1-cena4-video-12",
        type: "video",
        sceneLabel: "Vídeo 12",
        title: "Argo Stormhold",
        src: `${BASE_RELEASE_URL}/cap1cena4video12.mp4`,
        caption: "Cena 4 — Vídeo 12."
    },
    {
        id: "cap1-cena4-texto-13",
        type: "text",
        paragraphs: [
            "Kylo estreitou os olhos, firme:",
            "— Eu não tenho dúvidas. Já sei o que tenho que fazer!",
            "Argo sorriu com sarcasmo.",
            "— E como pretende, sozinho, derrotar um império que dura séculos?",
            "Caleb se assustou.",
            "— Como você sabe disso?",
            "— Porque essa guerra é muito mais antiga do que vocês imaginam. Vocês não estão prontos para enfrentar um exército inteiro. Precisam ficar mais fortes e encontrar aliados."
        ]
    },
    {
        id: "cap1-cena4-video-13",
        type: "video",
        sceneLabel: "Vídeo 13",
        title: "Uma Guerra Mais Antiga",
        src: `${BASE_RELEASE_URL}/cap1cena4video13.mp4`,
        caption: "Cena 4 — Vídeo 13."
    },
    {
        id: "cap1-cena4-texto-14",
        type: "text",
        paragraphs: [
            "Caleb olhou para o livro que carregava. Argo, ao vê-lo, arregalou os olhos.",
            "— É incrível que esse livro tenha chegado até você. O governo destruiu quase todos para sufocar esperanças. Caleb, você ainda não despertou seu verdadeiro potencial."
        ]
    },
    {
        id: "cap1-cena4-video-14",
        type: "video",
        sceneLabel: "Vídeo 14",
        title: "O Livro Que Sobreviveu",
        src: `${BASE_RELEASE_URL}/cap1cena4video14.mp4`,
        caption: "Cena 4 — Vídeo 14."
    },
    {
        id: "cap1-cena4-texto-15",
        type: "text",
        paragraphs: [
            "Argo andou um pouco, abriu um baú antigo. De dentro, retirou um pergaminho e o entregou a Caleb. Depois, ergueu uma katana reluzente e olhou nos olhos de Kylo.",
            "— Esta é a Dark Tsurugi IV. Forjada por mãos que conheciam a essência da guerra e da liberdade. Não é apenas uma arma... é um legado."
        ]
    },
    {
        id: "cap1-cena4-video-15",
        type: "video",
        sceneLabel: "Vídeo 15",
        title: "Dark Tsurugi IV",
        src: `${BASE_RELEASE_URL}/cap1cena4video15.mp4`,
        caption: "Cena 4 — Vídeo 15."
    },
    {
        id: "cap1-cena4-texto-16",
        type: "text",
        paragraphs: [
            "Caleb abriu o pergaminho. Nele havia três símbolos: um nome — Raitory, um emblema desconhecido e o desenho de um machado. Ao focar no emblema, Caleb entrou em transe. Viu um cristal flutuando dentro de uma fortaleza cercada pelo exército do governo mundial. Era o lácrima, que carregava o poder do selo e o transportava para um portal mágico com runas antigas."
        ]
    },
    {
        id: "cap1-cena4-video-16",
        type: "video",
        sceneLabel: "Vídeo 16",
        title: "Raitory e o Lácrima",
        src: `${BASE_RELEASE_URL}/cap1cena4video16.mp4`,
        caption: "Cena 4 — Vídeo 16."
    },
    {
        id: "cap1-cena4-texto-17",
        type: "text",
        paragraphs: [
            "Caleb acordou em segundos, mas ninguém percebeu o que acontecera. Argo suspirou, deitou-se e silenciou. Kylo percebeu que ele não estava mais vivo. Em silêncio, prendeu a katana nas costas. Caleb guardou o pergaminho dentro do livro. Juntos, desceram rumo a Bohemian."
        ]
    },
    {
        id: "cap1-cena4-video-17",
        type: "video",
        sceneLabel: "Vídeo 17",
        title: "O Último Suspiro e o Rumo a Bohemian",
        src: `${BASE_RELEASE_URL}/cap1cena4video17.mp4`,
        caption: "Cena 4 — Vídeo 17."
    }
];

const cap1Cena5Blocks: SceneBlock[] = [
    {
        id: "cap1-cena5-texto-1",
        type: "text",
        paragraphs: [
            "Após alguns minutos andando pelas proximidades do cais de Captur, Kylo e Caleb avistaram a entrada da cidade de Bohemian.",
            "— Ali está a cidade, e mais alguns minutos ao leste tem uma pequena base do exército do governo mundial. — Disse Kylo.",
            "— Vamos pela cidade ver se descobrimos algo. — Respondeu Caleb.",
            "E continuaram em direção à cidade."
        ]
    },
    {
        id: "cap1-cena5-video-1",
        type: "video",
        sceneLabel: "Vídeo 1",
        title: "Os Portões de Bohemian",
        src: `${BASE_RELEASE_URL}/cap1cena5video1.mp4`,
        caption: "Cena 5 — Vídeo 1."
    },
    {
        id: "cap1-cena5-texto-2",
        type: "text",
        paragraphs: [
            "Entraram então na cidade de Bohemian, que não era muito grande, mas era realmente bem movimentada. Mas o clima mudou rapidamente: os aldeões começaram a se entreolhar, saíram do meio das ruas para as calçadas e ficaram temerosos, encarando Caleb e Kylo como se estivessem com medo.",
            "Os aldeões começaram a cochichar entre si até que uma jovem mulher apareceu para lhes dar as boas-vindas.",
            "— Sejam bem-vindos à cidade de Bohemian! — disse a jovem. — Nosso prefeito não está na cidade no momento, deve ter ido a uma viagem de negócios, mas venham comigo! — E andaram em direção a um bar com a placa \"Saquêjáh\"."
        ]
    },
    {
        id: "cap1-cena5-video-2",
        type: "video",
        sceneLabel: "Vídeo 2",
        title: "Chegada a Bohemian e o bar Saquêjáh",
        src: `${BASE_RELEASE_URL}/cap1cena5video2.mp4`,
        caption: "Cena 5 — Vídeo 2."
    },
    {
        id: "cap1-cena5-texto-3",
        type: "text",
        paragraphs: [
            "Ao entrar no bar, foram recebidos por um senhor bem vestido que não parecia ser nativo.",
            "— Nunca vi vocês pela região, estão de passagem? — perguntou o homem.",
            "— Somos apenas viajantes, queríamos conhecer a cidade — respondeu Kylo, escondendo suas identidades para não gerar problemas para ninguém.",
            "De repente, o radar detector que Kylo carregava disparou, e eles ouviram gritos vindos de fora do bar."
        ]
    },
    {
        id: "cap1-cena5-video-3",
        type: "video",
        sceneLabel: "Vídeo 3",
        title: "O Radar Dispara em Saquêjáh",
        src: `${BASE_RELEASE_URL}/cap1cena5video3.mp4`,
        caption: "Cena 5 — Vídeo 3."
    },
    {
        id: "cap1-cena5-texto-4",
        type: "text",
        paragraphs: [
            "Então, eles saíram do bar e viram uma garota jogada no chão cercada por quatro soldados do governo mundial e um tenente. A garota jogada ao chão gritava pedindo que eles se afastassem, e Kylo e Caleb foram para perto da situação.",
            "— Não use seu poder! — disse Kylo para Caleb.",
            "— SAIAM DE PERTO DE MIM! — gritou a garota."
        ]
    },
    {
        id: "cap1-cena5-video-4",
        type: "video",
        sceneLabel: "Vídeo 4",
        title: "Cerco na Rua de Bohemian",
        src: `${BASE_RELEASE_URL}/cap1cena5video4.mp4`,
        caption: "Cena 5 — Vídeo 4."
    },
    {
        id: "cap1-cena5-texto-5",
        type: "text",
        paragraphs: [
            "Então pôs-se à frente o tenente que estava liderando o esquadrão. No ombro em seu uniforme havia uma pequena estrela, que diferenciava sua posição dos demais. E ele encarou os rapazes que vinham em sua direção.",
            "— Vocês não têm o que fazer aqui, deem meia volta e vão embora! — disse o tenente.",
            "— E quem é você para nos dizer o que fazer? — perguntou Caleb.",
            "— Eu sou o tenente Jinsal, e se não querem ter problemas com o governo mundial obedeçam e saiam daqui! — respondeu rispidamente o tenente."
        ]
    },
    {
        id: "cap1-cena5-video-5",
        type: "video",
        sceneLabel: "Vídeo 5",
        title: "Tenente Jinsal",
        src: `${BASE_RELEASE_URL}/cap1cena5video5.mp4`,
        caption: "Cena 5 — Vídeo 5."
    },
    {
        id: "cap1-cena5-texto-6",
        type: "text",
        paragraphs: [
            "— O que cinco membros do governo mundial querem com uma pobre garotinha? — perguntou Kylo, tentando acalmar a situação.",
            "— Já disse que não é da conta de vocês, deem meia volta e saiam daqui! — gritou o tenente Jinsal.",
            "— Então é assim que o governo mundial age? — questionou Caleb.",
            "O tenente viu então que eles não iriam ceder.",
            "— Ela usou um poder não autorizado e deve responder por isso! — disse o tenente Jinsal.",
            "— Tem alguma prova de que ela usou poder mágico? — perguntou Kylo.",
            "A jovem gritou:",
            "— Eu usei sim! Mas não vou me entregar! Eles levaram minha mãe e eu quero ela de volta!",
            "Kylo sorriu.",
            "— Assim fica difícil te ajudar, moça... — disse Kylo, rindo."
        ]
    },
    {
        id: "cap1-cena5-video-6",
        type: "video",
        sceneLabel: "Vídeo 6",
        title: "Confissão e Impasse",
        src: `${BASE_RELEASE_URL}/cap1cena5video6.mp4`,
        caption: "Cena 5 — Vídeo 6."
    },
    {
        id: "cap1-cena5-texto-7",
        type: "text",
        paragraphs: [
            "Então o tenente recuou e segurou a garota.",
            "— Vocês querem mesmo se opor ao governo mundial? — perguntou o tenente Jinsal com um sorriso maldoso no rosto.",
            "Os quatro soldados que estavam atrás se posicionaram na frente do tenente e se prepararam para o combate.",
            "Kylo sacou então sua nova katana pela primeira vez, mas antes que pudesse dizer algo, Caleb se pôs na sua frente e disse:",
            "— Não sei o que vocês acham que estão fazendo, mas isso é uma falta de respeito com a moça e ainda uma clara opressão da liberdade.",
            "Seus olhos ficaram azuis brilhantes e suas mãos se envolveram de uma energia azul.",
            "— O que é isso? Por que o radar não o detecta? — exclamou o tenente Jinsal, enfurecido. — ATAQUEM! — ordenou ele aos soldados, que sacaram suas espadas básicas e foram em direção a Caleb prontos para atacá-lo."
        ]
    },
    {
        id: "cap1-cena5-video-7",
        type: "video",
        sceneLabel: "Vídeo 7",
        title: "Chamas Azuis e o Primeiro Ataque",
        src: `${BASE_RELEASE_URL}/cap1cena5video7.mp4`,
        caption: "Cena 5 — Vídeo 7."
    },
    {
        id: "cap1-cena5-texto-8",
        type: "text",
        paragraphs: [
            "A luta contra os quatro soldados não demorou; percebia-se que Caleb e Kylo estavam em um nível acima, mesmo em meio à desvantagem.",
            "As chamas azuis de Caleb se tornaram uma aura que cobria seu corpo e fortalecia seus golpes, mas também se tornavam uma proteção contra os ataques inimigos.",
            "Kylo, por sua vez, tinha uma ótima habilidade com o uso de uma katana e, mesmo em sua primeira batalha utilizando a Dark Tsurugi IV, sentiu uma ligação com a katana."
        ]
    },
    {
        id: "cap1-cena5-video-8",
        type: "video",
        sceneLabel: "Vídeo 8",
        title: "Aura Azul e a Ligação com a Dark Tsurugi IV",
        src: `${BASE_RELEASE_URL}/cap1cena5video8.mp4`,
        caption: "Cena 5 — Vídeo 8."
    }
];

export const CAP1_DATA: ChapterData = {
    id: "cap1",
    number: 1,
    title: "O Despertar de Eryon",
    scenes: [
        {
            id: "cena1",
            sceneCode: "cap1_cena1",
            sceneLabel: "Cena 1",
            sceneTitle: "O Despertar nas Ruínas",
            paragraphs: cap1Cena1Blocks
                .filter((b) => b.type === "text")
                .flatMap((b) => b.paragraphs),
            videoSrc: `${BASE_RELEASE_URL}/cap1cena1video1.mp4`,
            videoCaption: "Cena 1 — Animação inicial do Capítulo 1.",
            blocks: cap1Cena1Blocks,
            prevScene: null,
            nextScene: {
                label: "Cena 2 • Buscando a resposta no oceano",
                route: "/capitulos/cap1/cena2"
            }
        },
        {
            id: "cena2",
            sceneCode: "cap1_cena2",
            sceneLabel: "Cena 2",
            sceneTitle: "Buscando a resposta no oceano",
            paragraphs: cap1Cena2Blocks
                .filter((b) => b.type === "text")
                .flatMap((b) => b.paragraphs),
            videoSrc: `${BASE_RELEASE_URL}/cap1cena2video1.mp4`,
            videoCaption: "Cena 2 — Vídeo 1.",
            blocks: cap1Cena2Blocks,
            prevScene: {
                label: "Cena 1 • O Despertar nas Ruínas",
                route: "/capitulos/cap1/cena1"
            },
            nextScene: {
                label: "Cena 3 • Rumo ao Norte",
                route: "/capitulos/cap1/cena3"
            }
        },
        {
            id: "cena3",
            sceneCode: "cap1_cena3",
            sceneLabel: "Cena 3",
            sceneTitle: "Rumo ao Norte",
            paragraphs: cap1Cena3Blocks
                .filter((b) => b.type === "text")
                .flatMap((b) => b.paragraphs),
            videoSrc: `${BASE_RELEASE_URL}/cap1cena3video1.mp4`,
            videoCaption: "Cena 3 — Vídeo 1.",
            blocks: cap1Cena3Blocks,
            prevScene: {
                label: "Cena 2 • Buscando a resposta no oceano",
                route: "/capitulos/cap1/cena2"
            },
            nextScene: {
                label: "Cena 4 • O Peso do Governo Mundial",
                route: "/capitulos/cap1/cena4"
            }
        },
        {
            id: "cena4",
            sceneCode: "cap1_cena4",
            sceneLabel: "Cena 4",
            sceneTitle: "O Peso do Governo Mundial",
            paragraphs: cap1Cena4Blocks
                .filter((b) => b.type === "text")
                .flatMap((b) => b.paragraphs),
            videoSrc: `${BASE_RELEASE_URL}/cap1cena4video1.mp4`,
            videoCaption: "Cena 4 — Vídeo 1.",
            blocks: cap1Cena4Blocks,
            prevScene: {
                label: "Cena 3 • Rumo ao Norte",
                route: "/capitulos/cap1/cena3"
            },
            nextScene: {
                label: "Cena 5 • Os Portões de Bohemian",
                route: "/capitulos/cap1/cena5"
            }
        },
        {
            id: "cena5",
            sceneCode: "cap1_cena5",
            sceneLabel: "Cena 5",
            sceneTitle: "Os Portões de Bohemian",
            paragraphs: cap1Cena5Blocks
                .filter((b) => b.type === "text")
                .flatMap((b) => b.paragraphs),
            videoSrc: `${BASE_RELEASE_URL}/cap1cena5video1.mp4`,
            videoCaption: "Cena 5 — Vídeo 1.",
            blocks: cap1Cena5Blocks,
            prevScene: {
                label: "Cena 4 • O Peso do Governo Mundial",
                route: "/capitulos/cap1/cena4"
            },
            nextScene: null
        }
    ]
};

export const CAP1_CENA1_DATA: SceneData = CAP1_DATA.scenes[0];
export const CAP1_CENA2_DATA: SceneData = CAP1_DATA.scenes[1];
export const CAP1_CENA3_DATA: SceneData = CAP1_DATA.scenes[2];
export const CAP1_CENA4_DATA: SceneData = CAP1_DATA.scenes[3];
export const CAP1_CENA5_DATA: SceneData = CAP1_DATA.scenes[4];
