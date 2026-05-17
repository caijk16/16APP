import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AlbumPage } from "./pages/AlbumPage";
import { RecordsPage } from "./pages/RecordsPage";
import { VaccinePage } from "./pages/VaccinePage";
import { ProfilePage } from "./pages/ProfilePage";

export default function App() {
  return (
    <div className="min-h-dvh font-display text-ink antialiased">
      {/* 桌面端：居中手机画框，便于演示 */}
      <div className="mx-auto min-h-dvh max-w-md shadow-2xl shadow-macaron-lavender/20 md:my-4 md:min-h-[812px] md:rounded-[2.5rem] md:border-[10px] md:border-ink/10 md:bg-white">
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="album" element={<AlbumPage />} />
            <Route path="records" element={<RecordsPage />} />
            <Route path="vaccine" element={<VaccinePage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}
