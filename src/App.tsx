import { HashRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import ChaptersPage from "./pages/capitulos/chapter_page";
import Cap1Cena1 from "./pages/capitulos/cap1/cap1_cena1";
import Cap1Cena2 from "./pages/capitulos/cap1/cap1_cena2";
import Cap1Cena3 from "./pages/capitulos/cap1/cap1_cena3";
import Cap1Cena4 from "./pages/capitulos/cap1/cap1_cena4";

export function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/capitulos" element={<ChaptersPage />} />
                <Route path="/capitulos/cap1/cena1" element={<Cap1Cena1 />} />
                <Route path="/capitulos/cap1/cena2" element={<Cap1Cena2 />} />
                <Route path="/capitulos/cap1/cena3" element={<Cap1Cena3 />} />
                <Route path="/capitulos/cap1/cena4" element={<Cap1Cena4 />} />
                <Route path="*" element={<Home />} />
            </Routes>
        </HashRouter>
    );
}

export default App;
