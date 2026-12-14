import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../../components/header";
import { CHAPTERS_DATA } from "../../data/chapters_data";
import "./chapter_reader.css";

const LAST_CHAPTER_STORAGE_KEY = "eryon_last_chapter";

export function ChapterReader(): React.JSX.Element {
    const { id } = useParams<{ id: string }>();
    const chapter =
        CHAPTERS_DATA.find((item) => item.id === id) ?? CHAPTERS_DATA[0];

    useEffect(() => {
        try {
            const targetPath = `/capitulo/${chapter.id}`;
            window.localStorage.setItem(LAST_CHAPTER_STORAGE_KEY, targetPath);
        } catch {
            // Ignora falhas de acesso ao localStorage em modo restrito
        }
    }, [chapter.id]);

    return (
        <main className="reader-page">
            <Header />

            <div className="reader-container">
                <div className="reader-topbar">
                    <Link to="/" className="reader-back-link">
                        ← Voltar ao início
                    </Link>
                    <span className="reader-chapter-tag">
                        Capítulo {chapter.number}
                    </span>
                </div>

                <h1 className="reader-title">{chapter.title}</h1>

                <section className="reader-blocks" aria-label="Conteúdo do capítulo">
                    {chapter.blocks.map((block) => {
                        if (block.type === "text") {
                            return (
                                <div key={block.id} className="reader-text-block">
                                    {block.paragraphs.map((paragraph, index) => (
                                        <p key={`${block.id}-${index}`} className="reader-paragraph">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            );
                        }

                        return (
                            <figure key={block.id} className="reader-video-block">
                                <div className="reader-video-header">
                                    <span className="reader-scene-badge">{block.sceneLabel}</span>
                                    <h2 className="reader-scene-title">{block.title}</h2>
                                </div>

                                {block.src ? (
                                    <video
                                        className="reader-video-player"
                                        src={block.src}
                                        controls
                                        playsInline
                                        preload="metadata"
                                    />
                                ) : (
                                    <div className="reader-video-placeholder">
                                        <p>Espaço reservado para a animação da {block.sceneLabel}.</p>
                                    </div>
                                )}

                                {block.caption && (
                                    <figcaption className="reader-video-caption">
                                        {block.caption}
                                    </figcaption>
                                )}
                            </figure>
                        );
                    })}
                </section>
            </div>
        </main>
    );
}

export default ChapterReader;
