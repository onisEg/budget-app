import { NavLink, Route, Routes } from "react-router";
import HistoryPage from "./pages/HistoryPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import texts from "./config/texts.json";
import BudgetDetailPage from "./pages/BudgetDetailPage";

export default function App() {
  return (
    <div className="mx-auto max-w-5xl p-4">
      <nav aria-label={texts.navigation.label} className="flex gap-6">
        <NavLink to="/">{texts.navigation.home}</NavLink>
        <NavLink to="/history">{texts.navigation.history}</NavLink>
        <nav aria-label={texts.navigation.label} className="flex gap-6 print:hidden"></nav>
      </nav>
      <main className="py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/budget/:id" element={<BudgetDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
