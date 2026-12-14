import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/header";
import "./cap1_cena1.css";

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
    sceneTitle: "Abertura da Cena 1",
    paragraphs: [
        "Escreva aqui o texto inicial da cena 1 do capítulo 1."
    ],
    videoSrc: "",
    videoCaption: "Área reservada para a animação da cena 1 (cap1_cena1)."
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
        <main className="cap1-cena1-page">
            <Header />

            <div className="cap1-cena1-container">
                <div className="cap1-cena1-topbar">
                    <Link to="/capitulos" className="cap1-cena1-back-link">
                        ← Capítulos
                    </Link>
                    <span className="cap1-cena1-chapter-label">
                        {CAP1_CENA1_DATA.chapterTitle}
                    </span>
                </div>

                <header className="cap1-cena1-header">
                    <span className="cap1-cena1-tag">{CAP1_CENA1_DATA.sceneLabel}</span>
                    <h1 className="cap1-cena1-title">{CAP1_CENA1_DATA.sceneTitle}</h1>
                </header>

                <section className="cap1-cena1-text-block" aria-label="Texto da cena 1">
                    {CAP1_CENA1_DATA.paragraphs.map((paragraph, idx) => (
                        <p key={`cap1-cena1-p-${idx}`} className="cap1-cena1-paragraph">
                            {paragraph}
                        </p>
                    ))}
                </section>

                <figure className="cap1-cena1-video-block">
                    {CAP1_CENA1_DATA.videoSrc ? (
                        <video
                            className="cap1-cena1-video"
                            src={CAP1_CENA1_DATA.videoSrc}
                            controls
                            playsInline
                            preload="metadata"
                        />
                    ) : (
                        <div className="cap1-cena1-video-placeholder">
                            <p>Animação de {CAP1_CENA1_DATA.sceneCode} pronta para ser inserida.</p>
                        </div>
                    )}
                    <figcaption className="cap1-cena1-caption">
                        {CAP1_CENA1_DATA.videoCaption}
                    </figcaption>
                </figure>
            </div>
        </main>
    );
}

export default Cap1Cena1;
