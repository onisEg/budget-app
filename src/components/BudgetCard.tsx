import { Link } from "react-router";
import { CURRENCY } from "../config/services";
import texts from "../config/texts.json";
import type { Budget } from "../types/budget";

interface BudgetCardProps {
  budget: Budget;
}

export default function BudgetCard({ budget }: BudgetCardProps) {
  const { id, client, lines, total, createdAt } = budget;

  return (
    <li className="rounded-2xl bg-white p-5 shadow-md">
      <article className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold">
            <Link to={`/budget/${id}`} className="hover:underline">
              {client.name}
            </Link>
          </h2>
          <p className="text-sm text-gray-600">{client.email}</p>
          <p className="text-sm text-gray-600">{client.phone}</p>
          <p className="text-sm text-gray-600">
            <time dateTime={createdAt}>{new Date(createdAt).toLocaleDateString()}</time>
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium">{texts.history.services}</h3>
          <ul className="list-disc pl-5 text-sm">
            {lines.map((line) => (
              <li key={line.id}>{line.name}</li>
            ))}
          </ul>
        </div>

        <p className="md:text-right">
          <span className="block text-sm text-gray-600">{texts.history.total}</span>
          <span className="text-3xl font-extrabold">
            {total} {CURRENCY}
          </span>
        </p>
      </article>
    </li>
  );
}
