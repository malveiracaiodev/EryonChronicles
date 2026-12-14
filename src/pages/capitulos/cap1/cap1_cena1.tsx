import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/header";
import "../cena.css";

const LAST_CHAPTER_STORAGE_KEY = "eryon_last_chapter";

interface SceneData {
    chapterTitle: string;
    sceneCode: string;
    sceneLabel: string;
    sceneTitle: string;
    paragraphs: string[];
    videoSrc?: string;
    videoCaption: string;
}

const CAP1_CENA1_DATA: SceneData = {
    chapterTitle: "Capítulo 1 • O Despertar de Eryon",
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
};

export function Cap1Cena1(): React.JSX.Element {
    useEffect(() => {
        try {
            window.localStorage.setItem(
                LAST_CHAPTER_STORAGE_KEY,
                "/capitulos/cap1/cena1"
            );
        } catch {
            // Ignora falhas de acesso ao localStorage em modo restrito
        }
    }, []);

    return (
        <main className="cena-page">
            <Header />

            <div className="cena-container">
                <div className="cena-topbar">
                    <Link to="/capitulos" className="cena-back-link">
                        ← Capítulos
                    </Link>
                    <span className="cena-chapter-label">
                        {CAP1_CENA1_DATA.chapterTitle}
                    </span>
                </div>

                <header className="cena-header">
                    <span className="cena-tag">{CAP1_CENA1_DATA.sceneLabel}</span>
                    <h1 className="cena-title">{CAP1_CENA1_DATA.sceneTitle}</h1>
                </header>

                <section className="cena-text-block" aria-label="Texto da cena 1">
                    {CAP1_CENA1_DATA.paragraphs.map((paragraph, idx) => (
                        <p key={`cap1-cena1-p-${idx}`} className="cena-paragraph">
                            {paragraph}
                        </p>
                    ))}
                </section>

                <figure className="cena-video-block">
                    {CAP1_CENA1_DATA.videoSrc ? (
                        <video
                            className="cena-video"
                            src={CAP1_CENA1_DATA.videoSrc}
                            controls
                            playsInline
                            preload="metadata"
                        />
                    ) : (
                        <div className="cena-video-placeholder">
                            <p>Animação de {CAP1_CENA1_DATA.sceneCode} pronta para ser inserida.</p>
                        </div>
                    )}
                    <figcaption className="cena-caption">
                        {CAP1_CENA1_DATA.videoCaption}
                    </figcaption>
                </figure>
            </div>
        </main>
    );
}

export default Cap1Cena1;
