import { useEffect } from "react";
import { SceneNav } from "../../../components/SceneNav";
import { CAP1_CENA5_DATA } from "./cap1_data";
import "./cena.css";

export default function Cap1Cena5() {
    useEffect(() => {
        try {
            localStorage.setItem(
                "eryon_last_chapter",
                JSON.stringify({
                    chapterId: "cap1",
                    chapterNumber: 1,
                    chapterTitle: "O Despertar de Eryon",
                    sceneId: "cena5",
                    sceneLabel: "Cena 5",
                    sceneTitle: "Os Portões de Bohemian",
                    route: "/capitulos/cap1/cena5",
                    updatedAt: Date.now()
                })
            );
        } catch {
            // Ignora erro de storage em ambientes restritos
        }
    }, []);

    return (
        <main className="cena-page">
            <header className="cena-header">
                <span className="cena-kicker">Capítulo 1 • Cena 5</span>
                <h1>Os Portões de Bohemian</h1>
            </header>

            <section className="cena-content">
                {CAP1_CENA5_DATA.blocks.map((block) => {
                    if (block.type === "text") {
                        return (
                            <div key={block.id} className="cena-text-block">
                                {block.paragraphs.map((paragraph, index) => (
                                    <p key={`${block.id}-${index}`}>{paragraph}</p>
                                ))}
                            </div>
                        );
                    }

                    return (
                        <figure key={block.id} className="cena-video-block">
                            <figcaption className="cena-video-header">
                                <span className="cena-video-label">{block.sceneLabel}</span>
                                <strong>{block.title}</strong>
                            </figcaption>
                            <video
                                className="cena-video"
                                src={block.src}
                                controls
                                preload="metadata"
                                playsInline
                            />
                            <p className="cena-caption">{block.caption}</p>
                        </figure>
                    );
                })}
            </section>

            <SceneNav
                prevScene={{
                    label: "Cena 4 • O Peso do Governo Mundial",
                    route: "/capitulos/cap1/cena4"
                }}
                nextScene={null}
            />
        </main>
    );
}
