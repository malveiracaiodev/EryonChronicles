import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../../../components/header";
import type { SceneBlock } from "../../../data/scene_types";
import { SceneNav } from "../scene_nav";
import { CAP1_CENA4_DATA, CAP1_DATA } from "./cap1_data";
import "../cena.css";

const LAST_CHAPTER_STORAGE_KEY = "eryon_last_chapter";

export function Cap1Cena4(): React.JSX.Element {
    const chapterHeaderLabel = `Capítulo ${CAP1_DATA.number} • ${CAP1_DATA.title}`;
    const blocks: SceneBlock[] = CAP1_CENA4_DATA.blocks ?? [];
    const prevScene = CAP1_CENA4_DATA.prevScene ?? {
        label: "Cena 3 • Rumo ao Norte",
        route: "/capitulos/cap1/cena3"
    };
    const nextScene = CAP1_CENA4_DATA.nextScene ?? {
        label: "Cena 5 • Os Portões de Bohemian",
        route: "/capitulos/cap1/cena5"
    };

    useEffect(() => {
        try {
            window.localStorage.setItem(
                LAST_CHAPTER_STORAGE_KEY,
                "/capitulos/cap1/cena4"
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
                    <span className="cena-tag">{CAP1_CENA4_DATA.sceneLabel}</span>
                    <h1 className="cena-title">{CAP1_CENA4_DATA.sceneTitle}</h1>
                </header>

                <section className="cena-blocks" aria-label="Conteúdo da cena 4">
                    {blocks.map((block: SceneBlock) => {
                        if (block.type === "text") {
                            return (
                                <div key={block.id} className="cena-text-block">
                                    {block.paragraphs.map((paragraph: string, idx: number) => (
                                        <p
                                            key={`${block.id}-p-${idx}`}
                                            className="cena-paragraph"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            );
                        }

                        return (
                            <figure key={block.id} className="cena-video-block">
                                <div className="cena-video-header">
                                    <span className="cena-scene-badge">
                                        {block.sceneLabel}
                                    </span>
                                    <h2 className="cena-scene-title">
                                        {block.title}
                                    </h2>
                                </div>

                                {block.src ? (
                                    <video
                                        className="cena-video"
                                        src={block.src}
                                        controls
                                        playsInline
                                        preload="metadata"
                                    />
                                ) : (
                                    <div className="cena-video-placeholder">
                                        <p>
                                            Animação de {block.sceneLabel} pronta para ser inserida.
                                        </p>
                                    </div>
                                )}

                                {block.caption && (
                                    <figcaption className="cena-caption">
                                        {block.caption}
                                    </figcaption>
                                )}
                            </figure>
                        );
                    })}
                </section>

                <SceneNav
                    prevScene={prevScene}
                    nextScene={nextScene}
                />
            </div>
        </main>
    );
}

export default Cap1Cena4;
