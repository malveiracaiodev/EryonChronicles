import React, { useEffect, useState } from "react";
import backgroundVideo from "../assets/background.mp4";
import "./Hero.css";

const LAST_CHAPTER_KEY = "eryon_last_chapter";
const FALLBACK_ROUTE = "#/capitulos";

function normalizeHashRoute(rawRoute: string | null): string {
    if (!rawRoute) {
        return FALLBACK_ROUTE;
    }

    const trimmed = rawRoute.trim();
    if (!trimmed) {
        return FALLBACK_ROUTE;
    }

    if (trimmed.startsWith("#/")) {
        return trimmed;
    }

    if (trimmed.startsWith("#")) {
        const withoutHash = trimmed.slice(1);
        return withoutHash.startsWith("/")
            ? `#${withoutHash}`
            : `#/${withoutHash}`;
    }

    return trimmed.startsWith("/") ? `#${trimmed}` : `#/${trimmed}`;
}

export function Hero(): React.JSX.Element {
    const [continueHref, setContinueHref] = useState<string>(FALLBACK_ROUTE);

    useEffect(() => {
        try {
            const savedRoute = window.localStorage.getItem(LAST_CHAPTER_KEY);
            setContinueHref(normalizeHashRoute(savedRoute));
        } catch {
            setContinueHref(FALLBACK_ROUTE);
        }
    }, []);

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
                    <a className="hero-btn hero-btn-primary" href={continueHref}>
                        Continuar de onde parou
                    </a>

                    <a className="hero-btn hero-btn-secondary" href="#/capitulos">
                        Explorar capítulos
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;
