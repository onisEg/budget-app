import { useMemo, useState } from "react";
import { Link } from "react-router";
import BudgetCard from "../components/BudgetCard";
import { SERVICES } from "../config/services";
import texts from "../config/texts.json";
import { getBudgets } from "../services/budgetStorage";
import {
  filterBudgets,
  type BudgetQuery,
  type ServiceFilter,
  type SortDirection,
  type SortField,
} from "../utils/filterBudgets";

const INITIAL_QUERY: BudgetQuery = {
  search: "",
  service: "all",
  sortField: "date",
  sortDirection: "desc",
};
const SORT_FIELDS: SortField[] = ["date", "amount", "name"];
const SORT_DIRECTIONS: SortDirection[] = ["desc", "asc"];
const CONTROL_CLASS = "rounded-md border border-gray-400 px-3 py-2 font-normal";
const LABEL_CLASS = "flex flex-col gap-1 text-sm font-medium";

export default function HistoryPage() {
  const [budgets] = useState(getBudgets);
  const [query, setQuery] = useState<BudgetQuery>(INITIAL_QUERY);

  const visibleBudgets = useMemo(() => filterBudgets(budgets, query), [budgets, query]);

  if (budgets.length === 0) {
    return (
      <>
        <h1 className="text-3xl font-bold">{texts.history.title}</h1>
        <p className="mt-4 text-gray-600">
          {texts.history.empty}{" "}
          <Link to="/" className="text-brand underline">
            {texts.history.createFirst}
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold">{texts.history.title}</h1>

      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <label className={LABEL_CLASS}>
          {texts.history.search}
          <input
            type="search"
            value={query.search}
            onChange={(event) => setQuery({ ...query, search: event.target.value })}
            className={CONTROL_CLASS}
          />
        </label>

        <label className={LABEL_CLASS}>
          {texts.history.filterLabel}
          <select
            value={query.service}
            onChange={(event) => setQuery({ ...query, service: event.target.value as ServiceFilter })}
            className={CONTROL_CLASS}
          >
            <option value="all">{texts.history.allServices}</option>
            {SERVICES.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>
        </label>

        <label className={LABEL_CLASS}>
          {texts.history.sortLabel}
          <select
            value={query.sortField}
            onChange={(event) => setQuery({ ...query, sortField: event.target.value as SortField })}
            className={CONTROL_CLASS}
          >
            {SORT_FIELDS.map((field) => (
              <option key={field} value={field}>
                {texts.history.sortOptions[field]}
              </option>
            ))}
          </select>
        </label>

        <label className={LABEL_CLASS}>
          {texts.history.orderLabel}
          <select
            value={query.sortDirection}
            onChange={(event) => setQuery({ ...query, sortDirection: event.target.value as SortDirection })}
            className={CONTROL_CLASS}
          >
            {SORT_DIRECTIONS.map((direction) => (
              <option key={direction} value={direction}>
                {texts.history.orderOptions[direction]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p role="status" className="mt-4 text-sm text-gray-600">
        {visibleBudgets.length} {texts.history.resultsCount}
      </p>

      {visibleBudgets.length === 0 ? (
        <p className="mt-4">{texts.history.noResults}</p>
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {visibleBudgets.map((budget) => (
            <BudgetCard key={budget.id} budget={budget} />
          ))}
        </ul>
      )}
    </>
  );
}
