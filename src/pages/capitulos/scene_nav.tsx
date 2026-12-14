import React from "react";
import { Link } from "react-router-dom";
import type { SceneNavItem } from "../../data/scene_types";

interface SceneNavProps {
    prevScene?: SceneNavItem | null;
    nextScene?: SceneNavItem | null;
}

export function SceneNav({
    prevScene,
    nextScene
}: SceneNavProps): React.JSX.Element | null {
    if (!prevScene && !nextScene) {
        return null;
    }

    return (
        <nav className="cena-footer-nav" aria-label="Navegação entre cenas">
            {prevScene ? (
                <Link
                    to={prevScene.route}
                    className="cena-nav-btn cena-nav-btn--prev"
                >
                    <span className="cena-nav-direction">← Cena anterior</span>
                    <span className="cena-nav-title">{prevScene.label}</span>
                </Link>
            ) : (
                <div className="cena-nav-spacer" aria-hidden="true" />
            )}

            {nextScene ? (
                <Link
                    to={nextScene.route}
                    className="cena-nav-btn cena-nav-btn--next"
                >
                    <span className="cena-nav-direction">Próxima cena →</span>
                    <span className="cena-nav-title">{nextScene.label}</span>
                </Link>
            ) : (
                <div className="cena-nav-spacer" aria-hidden="true" />
            )}
        </nav>
    );
}

export default SceneNav;
