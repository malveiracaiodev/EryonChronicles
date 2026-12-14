import React, { useEffect, useState } from "react";
import backgroundVideo from "../../assets/background.mp4";
import headerBanner from "../../assets/Header.png";
import "./Hero.css";

const LAST_CHAPTER_KEY = "eryon_last_chapter";
const FALLBACK_ROUTE = "#/capitulos";

export function Hero(): React.JSX.Element {
    const [continueHref, setContinueHref] = useState<string>(FALLBACK_ROUTE);

    useEffect(() => {
        try {
            const savedRoute = window.localStorage.getItem(LAST_CHAPTER_KEY);
            if (savedRoute && savedRoute.trim().length > 0) {
                setContinueHref(savedRoute);
            }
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
                <img
                    className="hero-banner"
                    src={headerBanner}
                    alt="Eryon Chronicles"
                />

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
