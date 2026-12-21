import { Link } from "react-router";
import BudgetCard from "../components/BudgetCard";
import texts from "../config/texts.json";
import { getBudgets } from "../services/budgetStorage";

export default function HistoryPage() {
  const budgets = getBudgets();

  return (
    <>
      <h1 className="text-3xl font-bold">{texts.history.title}</h1>

      {budgets.length === 0 ? (
        <p className="mt-4 text-gray-600">
          {texts.history.empty}{" "}
          <Link to="/" className="text-brand underline">
            {texts.history.createFirst}
          </Link>
        </p>
      ) : (
        <ul className="mt-6 flex flex-col gap-4">
          {budgets.map((budget) => (
            <BudgetCard key={budget.id} budget={budget} />
          ))}
        </ul>
      )}
    </>
  );
}
