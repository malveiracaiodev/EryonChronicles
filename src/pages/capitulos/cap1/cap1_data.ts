import type { ChapterData } from "../../../data/scene_types";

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
            paragraphs: [
                "O silêncio era absoluto. Apenas o som distante do vento ecoava entre as ruínas. Caleb abriu os olhos lentamente, piscando contra a luz dourada do sol que atravessava as frestas das muralhas quebradas. O chão frio e coberto de poeira o recebia como se fosse parte dele. Por um instante, não soube se estava vivo ou sonhando.",
                "Com esforço, ergueu-se. Seus olhos vagaram pelo cenário: uma cidade esquecida, tomada por vinhas grossas que se entrelaçam nas paredes rachadas e nas torres desmoronadas. O tempo parecia ter parado ali. Nenhum som de passos, nenhum sinal de vida. Apenas abandono."
            ],
            videoSrc:
                "https://github.com/malveiracaiodev/EryonChronicles/releases/download/Cap1Videos/cap1cena1video1.mp4",
            videoCaption: "Cena 1 — Animação inicial do Capítulo 1."
        }
    ]
};

export const CAP1_CENA1_DATA = CAP1_DATA.scenes[0];
