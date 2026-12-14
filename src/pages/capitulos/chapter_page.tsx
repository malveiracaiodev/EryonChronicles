import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import "./chapters_page.css";

interface SceneItem {
    id: string;
    label: string;
    title: string;
    formatLabel: string;
    route: string;
}

interface ChapterItem {
    id: string;
    numberLabel: string;
    title: string;
    description: string;
    scenesLabel: string;
    locked?: boolean;
    scenes: SceneItem[];
}

interface BookItem {
    id: string;
    eyebrow: string;
    title: string;
    locked?: boolean;
    chapters: ChapterItem[];
}

const BOOKS_DATA: BookItem[] = [
    {
        id: "livro-1",
        eyebrow: "Livro I • A Jornada Inicial",
        title: "Caleb Fate",
        chapters: [
            {
                id: "cap1",
                numberLabel: "CAPÍTULO 1",
                title: "O Silêncio",
                description:
                    "Cada fragmento guarda uma memória. Descubra os primeiros passos de Caleb.",
                scenesLabel: "1 cena disponível →",
                scenes: [
                    {
                        id: "cap1_cena1",
                        label: "Cena 1",
                        title: "O Despertar nas Ruínas",
                        formatLabel: "Leitura / Vídeo",
                        route: "/capitulos/cap1/cena1"
                    }
                ]
            },
            {
                id: "cap2",
                numberLabel: "CAPÍTULO 2",
                title: "Próximo Capítulo",
                description: "Em breve...",
                scenesLabel: "Em breve...",
                locked: true,
                scenes: []
            }
        ]
    },
    {
        id: "livros-futuros",
        eyebrow: "Livros Futuros",
        title: "Próximos Livros",
        locked: true,
        chapters: []
    }
];

export function ChaptersPage(): React.JSX.Element {
    const [selectedBookId, setSelectedBookId] = useState<string>("livro-1");
    const [selectedChapterId, setSelectedChapterId] = useState<string>("cap1");

    const activeBook =
        BOOKS_DATA.find((book) => book.id === selectedBookId) ?? BOOKS_DATA[0];

    const availableChapters = activeBook.chapters;
    const activeChapter =
        availableChapters.find((cap) => cap.id === selectedChapterId && !cap.locked) ??
        availableChapters.find((cap) => !cap.locked) ??
        availableChapters[0];

    function handleSelectBook(book: BookItem) {
        if (book.locked) return;
        setSelectedBookId(book.id);
        const firstUnlocked = book.chapters.find((cap) => !cap.locked);
        if (firstUnlocked) {
            setSelectedChapterId(firstUnlocked.id);
        }
    }

    function handleSelectChapter(chapter: ChapterItem) {
        if (chapter.locked) return;
        setSelectedChapterId(chapter.id);
    }

    return (
        <div className="guide-page">
            <Navbar />

            <main className="guide-container">
                <section className="guide-hero">
                    <h1 className="guide-title">Guia de Episódios</h1>
                    <p className="guide-subtitle">
                        Escolha um livro, deslize pelos capítulos e abra qualquer cena livremente.
                    </p>
                </section>

                {/* Seletor de Livros */}
                <section className="book-selector-row" aria-label="Seleção de livro">
                    {BOOKS_DATA.map((book) => {
                        const isSelected = book.id === activeBook.id && !book.locked;

                        return (
                            <button
                                key={book.id}
                                type="button"
                                disabled={book.locked}
                                onClick={() => handleSelectBook(book)}
                                className={`book-card ${
                                    isSelected ? "is-selected" : ""
                                } ${book.locked ? "is-locked" : ""}`}
                            >
                                <span className="book-card-eyebrow">{book.eyebrow}</span>
                                <span className="book-card-title-row">
                                    <span className="book-card-title">{book.title}</span>
                                    {book.locked && (
                                        <span className="lock-icon" aria-hidden="true">
                                            🔒
                                        </span>
                                    )}
                                </span>
                            </button>
                        );
                    })}
                </section>

                {/* Carrossel / Grade de Capítulos */}
                {activeChapter && (
                    <section className="chapters-carousel" aria-label="Capítulos do livro">
                        {availableChapters.map((chapter) => {
                            const isActive =
                                chapter.id === activeChapter.id && !chapter.locked;

                            return (
                                <button
                                    key={chapter.id}
                                    type="button"
                                    disabled={chapter.locked}
                                    onClick={() => handleSelectChapter(chapter)}
                                    className={`chapter-tile ${
                                        isActive ? "is-active" : ""
                                    } ${chapter.locked ? "is-locked" : ""}`}
                                >
                                    <span className="chapter-tile-number">
                                        {chapter.numberLabel}
                                    </span>
                                    <h2 className="chapter-tile-title">{chapter.title}</h2>
                                    <p className="chapter-tile-desc">{chapter.description}</p>
                                    <span className="chapter-tile-meta">
                                        {chapter.scenesLabel}
                                    </span>
                                </button>
                            );
                        })}
                    </section>
                )}

                {/* Cenas do Capítulo Selecionado */}
                {activeChapter && !activeChapter.locked && (
                    <section
                        className="scenes-panel"
                        aria-label={`Cenas de ${activeChapter.title}`}
                    >
                        <h2 className="scenes-panel-heading">
                            Cenas — {activeChapter.numberLabel === "CAPÍTULO 1" ? "Capítulo 1" : activeChapter.numberLabel}:{" "}
                            {activeChapter.title}
                        </h2>

                        <div className="scenes-grid">
                            {activeChapter.scenes.map((scene) => (
                                <article key={scene.id} className="scene-card">
                                    <h3 className="scene-card-title">
                                        {scene.label}: {scene.title}
                                    </h3>
                                    <p className="scene-card-format">
                                        <span className="scene-format-dot" aria-hidden="true">
                                            ◎
                                        </span>
                                        {scene.formatLabel}
                                    </p>

                                    <Link to={scene.route} className="scene-start-btn">
                                        Iniciar Cena <span aria-hidden="true">▶</span>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <footer className="guide-footer">
                <p className="guide-footer-brand">Eryon Chronicles</p>
                <p className="guide-footer-quote">
                    Cada fragmento guarda uma memória.
                </p>
                <small className="guide-footer-copy">
                    © 2026 Eryon Chronicles. Todos os direitos reservados.
                </small>
            </footer>
        </div>
    );
}

export default ChaptersPage;
