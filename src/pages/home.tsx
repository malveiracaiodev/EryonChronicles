import React from "react";
import Navbar from "../components/navbar";
import Header from "../components/header";
import Hero from "../components/Hero";
import "./home.css";

export function Home(): React.JSX.Element {
    return (
        <main className="home-page">
            <Navbar />
            <Header />
            <Hero />

            <footer className="home-footer">
                <h3>Eryon Chronicles</h3>
                <p>Cada fragmento guarda uma memória.</p>
                <small>© 2026 Eryon Chronicles. Todos os direitos reservados.</small>
            </footer>
        </main>
    );
}

export default Home;
