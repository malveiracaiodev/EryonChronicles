import { HashRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import ChaptersPage from "./pages/capitulos/chapters_page.tsx";
import Cap1Cena1 from "./pages/capitulos/cap1/cap1_cena1";

export function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/capitulos" element={<ChaptersPage />} />
                <Route path="/capitulos/cap1/cena1" element={<Cap1Cena1 />} />
                <Route path="*" element={<Home />} />
            </Routes>
        </HashRouter>
    );
}

export default App;
