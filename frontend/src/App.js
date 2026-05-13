import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Overview from "@/pages/Overview";
import LogoPage from "@/pages/LogoPage";
import ColorPage from "@/pages/ColorPage";
import TypographyPage from "@/pages/TypographyPage";
import VoicePage from "@/pages/VoicePage";
import ImageryPage from "@/pages/ImageryPage";
import SocialPage from "@/pages/SocialPage";
import MockupPage from "@/pages/MockupPage";
import GuidelinesPage from "@/pages/GuidelinesPage";
import SheetPage from "@/pages/SheetPage";

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Overview />} />
                        <Route path="/logo" element={<LogoPage />} />
                        <Route path="/color" element={<ColorPage />} />
                        <Route path="/typography" element={<TypographyPage />} />
                        <Route path="/voice" element={<VoicePage />} />
                        <Route path="/imagery" element={<ImageryPage />} />
                        <Route path="/social" element={<SocialPage />} />
                        <Route path="/mockup" element={<MockupPage />} />
                        <Route path="/guidelines" element={<GuidelinesPage />} />
                    </Route>
                    <Route path="/sheet" element={<SheetPage />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
