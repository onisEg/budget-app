import { Link } from "react-router";
import { CURRENCY } from "../config/services";
import texts from "../config/texts.json";
import type { Budget } from "../types/budget";

interface BudgetCardProps {
  budget: Budget;
}

export default function BudgetCard({ budget }: BudgetCardProps) {
  const { id, client, lines, total, createdAt, webOptions } = budget;

  return (
    <li className="rounded-2xl bg-white p-5 shadow-md md:px-8">
      <article className="grid gap-4 md:grid-cols-[1fr_14rem_9rem] md:items-center">
        <div>
          <h3 className="text-xl font-bold">
            <Link to={`/budget/${id}`} className="hover:underline">
              {client.name}
            </Link>
          </h3>
          <p className="text-sm text-gray-600">{client.email}</p>
          <p className="text-sm text-gray-600">{client.phone}</p>
          <p className="text-sm text-gray-600">
            <time dateTime={createdAt}>{new Date(createdAt).toLocaleDateString()}</time>
          </p>
        </div>

        <div>
          <p className="text-sm font-bold">{texts.history.services}</p>
          <ul className="list-disc pl-5 text-sm">
            {lines.map((line) => (
              <li key={line.id}>
                {line.name}
                {line.id === "web" &&
                  webOptions &&
                  ` (${webOptions.pages} ${texts.detail.pages}, ${webOptions.languages} ${texts.detail.languages})`}
              </li>
            ))}
          </ul>
        </div>

        <p className="md:text-right">
          <span className="block text-sm text-gray-500">{texts.history.total}</span>
          <span className="text-4xl font-extrabold">
            {total} <span className="text-lg">{CURRENCY}</span>
          </span>
        </p>
      </article>
    </li>
  );
}
