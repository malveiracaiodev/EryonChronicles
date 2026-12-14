import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header";
import "./chapters_page.css";

interface ChapterOption {
    id: string;
    numberLabel: string;
    title: string;
    summary: string;
    sceneRoute: string;
    available: boolean;
}

const CHAPTER_OPTIONS: ChapterOption[] = [
    {
        id: "capitulo-1",
        numberLabel: "Capítulo 01",
        title: "O Despertar de Eryon",
        summary: "Preparado com a Cena 1 pronta para inserir texto e animação.",
        sceneRoute: "/capitulo-1/cena-1",
        available: true
    }
];

export function ChaptersPage(): React.JSX.Element {
    return (
        <main className="chapters-page">
            <Header />

            <div className="chapters-container">
                <div className="chapters-topbar">
                    <Link to="/" className="chapters-back-link">
                        ← Voltar para a Home
                    </Link>
                    <span className="chapters-badge">Seleção de Capítulos</span>
                </div>

                <h1 className="chapters-title">Capítulos</h1>
                <p className="chapters-subtitle">
                    Escolha o capítulo para abrir a cena preparada.
                </p>

                <div className="chapters-grid">
                    {CHAPTER_OPTIONS.map((chapter) => (
                        <article key={chapter.id} className="chapter-card">
                            <span className="chapter-card-number">
                                {chapter.numberLabel}
                            </span>
                            <h2 className="chapter-card-title">{chapter.title}</h2>
                            <p className="chapter-card-summary">{chapter.summary}</p>

                            {chapter.available ? (
                                <Link to={chapter.sceneRoute} className="chapter-card-action">
                                    Abrir Cena 1 →
                                </Link>
                            ) : (
                                <span className="chapter-card-locked">Em breve</span>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default ChaptersPage;
