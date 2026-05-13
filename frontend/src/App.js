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
import ForParentsPage from "@/pages/ForParentsPage";
import ForTeachersPage from "@/pages/ForTeachersPage";
import MotionPage from "@/pages/MotionPage";
import GuidelinesPage from "@/pages/GuidelinesPage";
import DownloadsPage from "@/pages/DownloadsPage";
import SheetPage from "@/pages/SheetPage";
import LiveWebsitePage from "@/pages/LiveWebsitePage";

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
                        <Route path="/for-parents" element={<ForParentsPage />} />
                        <Route path="/for-teachers" element={<ForTeachersPage />} />
                        <Route path="/motion" element={<MotionPage />} />
                        <Route path="/guidelines" element={<GuidelinesPage />} />
                        <Route path="/downloads" element={<DownloadsPage />} />
                        <Route path="/live-website" element={<LiveWebsitePage />} />
                    </Route>
                    <Route path="/sheet" element={<SheetPage />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
