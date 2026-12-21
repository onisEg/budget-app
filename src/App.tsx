import { lazy, Suspense } from "react";
import { NavLink, Route, Routes } from "react-router";
import texts from "./config/texts.json";
import HomePage from "./pages/HomePage";

const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const BudgetDetailPage = lazy(() => import("./pages/BudgetDetailPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  return (
    <div className="mx-auto max-w-5xl p-4">
      <nav aria-label={texts.navigation.label} className="flex gap-6 print:hidden">
        <NavLink to="/">{texts.navigation.home}</NavLink>
        <NavLink to="/history">{texts.navigation.history}</NavLink>
      </nav>
      <main className="py-8">
        <Suspense fallback={<p role="status">{texts.loading}</p>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/budget/:id" element={<BudgetDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}
