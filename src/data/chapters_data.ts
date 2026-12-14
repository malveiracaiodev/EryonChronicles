export type ChapterBlock =
    | {
          id: string;
          type: "text";
          paragraphs: string[];
      }
    | {
          id: string;
          type: "video";
          sceneLabel: string;
          title: string;
          src?: string;
          caption?: string;
      };

export interface Chapter {
    id: string;
    number: number;
    title: string;
    blocks: ChapterBlock[];
}

export const CHAPTERS_DATA: Chapter[] = [
    {
        id: "capitulo-1",
        number: 1,
        title: "O Despertar de Eryon",
        blocks: [
            {
                id: "cap1-bloco-1",
                type: "text",
                paragraphs: [
                    "O silêncio era absoluto. Apenas o som distante do vento ecoava entre as ruínas. Caleb abriu os olhos lentamente, piscando contra a luz dourada do sol que atravessava as frestas das muralhas quebradas."
                ]
            },
            {
                id: "cap1-cena-1",
                type: "video",
                sceneLabel: "Cena 1",
                title: "O Despertar nas Ruínas",
                src: "https://github.com/malveiracaiodev/EryonChronicles/releases/download/Cap1Videos/cap1cena1video1.mp4",
                caption: "Cena 1 — Animação inicial do Capítulo 1."
            }
        ]
    }
];
