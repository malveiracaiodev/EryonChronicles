import React from "react";
import headerBanner from "../assets/header.png";
import "./header.css";

export function Header(): React.JSX.Element {
    return (
        <header className="site-header">
            <img
                className="site-header-banner"
                src={headerBanner}
                alt="Eryon Chronicles"
            />
        </header>
    );
}

export default Header;
