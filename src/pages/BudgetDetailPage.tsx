import { Link, useParams, useSearchParams } from "react-router";
import BudgetSummary from "../components/BudgetSummary";
import texts from "../config/texts.json";
import { getBudgetById } from "../services/budgetStorage";
import { parseSharedBudget, SHARE_PARAM } from "../utils/shareLink";
import ShareActions from "../components/ShareActions";

export default function BudgetDetailPage() {
    const { id } = useParams();
    const [searchParams]=useSearchParams();
  const budget = (id ? getBudgetById(id) : undefined) ?? parseSharedBudget(searchParams.get(SHARE_PARAM));

  if (!budget) {
    return (
      <>
        <h1 className="text-3xl font-bold">{texts.detail.notFoundTitle}</h1>
        <p className="mt-2 text-gray-600">{texts.detail.notFoundText}</p>
        <Link to="/" className="mt-4 inline-block text-brand underline">
          {texts.detail.backHome}
        </Link>
      </>
    );
  }

  const { client, webOptions } = budget;

  return (
    <article>
      <h1 className="text-3xl font-bold">{texts.detail.title}</h1>
      <p className="mt-1 text-sm text-gray-600">
        {texts.detail.date}: <time dateTime={budget.createdAt}>{new Date(budget.createdAt).toLocaleDateString()}</time>
      </p>

      <section className="mt-6 rounded-2xl bg-white p-5 shadow-md">
        <h2 className="text-xl font-bold">{texts.detail.client}</h2>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          <dt className="font-medium">{texts.form.name}</dt>
          <dd>{client.name}</dd>
          <dt className="font-medium">{texts.form.phone}</dt>
          <dd>{client.phone}</dd>
          <dt className="font-medium">{texts.form.email}</dt>
          <dd>{client.email}</dd>
        </dl>
      </section>

      {webOptions && (
        <p className="mt-4">
          {texts.detail.webOptions}: {webOptions.pages} {texts.detail.pages}, {webOptions.languages}{" "}
          {texts.detail.languages}
        </p>
      )}

      <BudgetSummary lines={budget.lines} total={budget.total} />
      <ShareActions budget={budget} />
    </article>
  );
}
