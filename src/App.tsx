import { lazy, Suspense } from "react";
import { Link, NavLink, Route, Routes } from "react-router";
import texts from "./config/texts.json";
import HomePage from "./pages/HomePage";

const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const BudgetDetailPage = lazy(() => import("./pages/BudgetDetailPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  return (
    <div className="mx-auto max-w-5xl p-4">
      <header className="flex items-center justify-between py-2 print:hidden">
        <Link to="/" className="flex items-center gap-2 text-sm font-bold">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-brand text-white">
            B
          </span>
          {texts.appName}
        </Link>
        <nav aria-label={texts.navigation.label} className="flex gap-4 text-sm">
          <NavLink to="/">{texts.navigation.home}</NavLink>
          <NavLink to="/history">{texts.navigation.history}</NavLink>
        </nav>
      </header>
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
