import { CURRENCY } from "../config/services";
import texts from "../config/texts.json";
import type { ServiceId } from "../types/budget";

interface BudgetLine {
  id: ServiceId;
  name: string;
  price: number;
}

interface BudgetSummaryProps {
  lines: BudgetLine[];
  total: number;
}

export default function BudgetSummary({ lines, total }: BudgetSummaryProps) {
  return (
    <section className="mt-8 rounded-2xl bg-gray-50 p-5">
      <h2 className="text-xl font-bold">{texts.summary.title}</h2>

      {lines.length === 0 ? (
        <p className="mt-2 text-gray-600">{texts.summary.empty}</p>
      ) : (
        <ul className="mt-3">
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

      <p role="status" className="mt-4 flex justify-between border-t pt-4 text-2xl font-bold">
        <span>{texts.summary.total}</span>
        <span>
          {total} {CURRENCY}
        </span>
      </p>
    </section>
  );
}
