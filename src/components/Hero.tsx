import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import backgroundVideo from "../assets/background.mp4";
import "./Hero.css";

const LAST_CHAPTER_KEY = "eryon_last_chapter";
const FALLBACK_ROUTE = "/capitulos";

function normalizeRouterPath(rawRoute: string | null): string {
    if (!rawRoute) {
        return FALLBACK_ROUTE;
    }

    let cleaned = rawRoute.trim();
    if (!cleaned) {
        return FALLBACK_ROUTE;
    }

    if (cleaned.startsWith("#")) {
        cleaned = cleaned.slice(1);
    }

    if (!cleaned.startsWith("/")) {
        cleaned = `/${cleaned}`;
    }

    return cleaned || FALLBACK_ROUTE;
}

export function Hero(): React.JSX.Element {
    const navigate = useNavigate();
    const [continueRoute, setContinueRoute] = useState<string>(FALLBACK_ROUTE);

    useEffect(() => {
        try {
            const savedRoute = window.localStorage.getItem(LAST_CHAPTER_KEY);
            setContinueRoute(normalizeRouterPath(savedRoute));
        } catch {
            setContinueRoute(FALLBACK_ROUTE);
        }
    }, []);

    const handleContinueClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        navigate(continueRoute);
    };

    const handleExploreChaptersClick = (
        event: React.MouseEvent<HTMLButtonElement>
    ) => {
        event.preventDefault();
        navigate("/capitulos");
    };

    return (
        <section className="hero">
            <video
                className="hero-video"
                src={backgroundVideo}
                autoPlay
                loop
                muted
                playsInline
            />

            <div className="hero-overlay" />

            <div className="hero-content">
                <div className="hero-actions">
                    <button
                        type="button"
                        className="hero-btn hero-btn-primary"
                        onClick={handleContinueClick}
                    >
                        Continuar de onde parou
                    </button>

                    <button
                        type="button"
                        className="hero-btn hero-btn-secondary"
                        onClick={handleExploreChaptersClick}
                    >
                        Explorar capítulos
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Hero;
