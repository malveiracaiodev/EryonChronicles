import React from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Cap1Cena1 from "./pages/capitulos/cap1/cap1_cena1";
import Cap1Cena2 from "./pages/capitulos/cap1/cap1_cena2";
import Cap1Cena3 from "./pages/capitulos/cap1/cap1_cena3";
import Cap1Cena4 from "./pages/capitulos/cap1/cap1_cena4";
import Cap1Cena5 from "./pages/capitulos/cap1/cap1_cena5";

export function App(): React.JSX.Element {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route
                    path="/capitulos"
                    element={<Navigate to="/capitulos/cap1/cena1" replace />}
                />
                <Route
                    path="/capitulos/cap1"
                    element={<Navigate to="/capitulos/cap1/cena1" replace />}
                />
                <Route path="/capitulos/cap1/cena1" element={<Cap1Cena1 />} />
                <Route path="/capitulos/cap1/cena2" element={<Cap1Cena2 />} />
                <Route path="/capitulos/cap1/cena3" element={<Cap1Cena3 />} />
                <Route path="/capitulos/cap1/cena4" element={<Cap1Cena4 />} />
                <Route path="/capitulos/cap1/cena5" element={<Cap1Cena5 />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </HashRouter>
    );
}

export default App;
