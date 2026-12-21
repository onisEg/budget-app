import { CURRENCY } from "../config/services";
import texts from "../config/texts.json";
import type { BudgetLine } from "../types/budget";

interface BudgetSummaryProps {
  lines: BudgetLine[];
  total: number;
}

export default function BudgetSummary({ lines, total }: BudgetSummaryProps) {
  return (
    <section className="mt-8 md:ml-auto md:w-96">
      <h2 className="sr-only">{texts.summary.title}</h2>

      {lines.length === 0 ? (
        <p className="text-right text-sm text-gray-600">{texts.summary.empty}</p>
      ) : (
        <ul className="flex flex-col gap-1 text-sm text-gray-700">
          {lines.map((line) => (
            <li key={line.id} className="flex justify-between">
              <span>{line.name}</span>
              <span>
                {line.price} {CURRENCY}
              </span>
            </li>
          ))}
        </ul>
      )}

      <p role="status" className="mt-3 flex items-baseline justify-between gap-4 border-t border-gray-200 pt-3">
        <span className="text-lg font-bold">{texts.summary.total}</span>
        <span className="text-4xl font-extrabold">
          {total} <span className="text-lg">{CURRENCY}</span>
        </span>
      </p>
    </section>
  );
}
