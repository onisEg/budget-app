import { NavLink, Route, Routes } from "react-router";
import HistoryPage from "./pages/HistoryPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <div className="mx-auto max-w-5xl p-4">
      <nav aria-label="Navegació principal" className="flex gap-6">
        <NavLink to="/">Nou pressupost</NavLink>
        <NavLink to="/history">Històric</NavLink>
      </nav>
      <main className="py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
