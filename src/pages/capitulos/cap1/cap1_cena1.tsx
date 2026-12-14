import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/header";
import { CAP1_CENA1_DATA, CAP1_DATA } from "./cap1_data";
import "../cena.css";

const LAST_CHAPTER_STORAGE_KEY = "eryon_last_chapter";

export function Cap1Cena1(): React.JSX.Element {
    const chapterHeaderLabel = `Capítulo ${CAP1_DATA.number} • ${CAP1_DATA.title}`;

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
                        {chapterHeaderLabel}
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
