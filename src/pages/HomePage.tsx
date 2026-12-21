import ServiceCard from "../components/ServiceCard";
import { SERVICES, WEB_PRICING } from "../config/services";
import texts from "../config/texts.json";
import { useBudgetCalculator } from "../hooks/useBudgetCalculator";
import BudgetSummary from "../components/BudgetSummary";
import NumberStepper from "../components/NumberStepper";
import ClientForm from "../components/ClientForm";
import { saveBudget } from "../services/budgetStorage";
import { createBudget } from "../utils/createBudget";
import type { Client } from "../types/budget";
import { useNavigate } from "react-router";
import Hero from "../components/Hero";
import BudgetHistory from "../components/BudgetHistory";

export default function HomePage() {
  const navigate = useNavigate();
  const { selectedIds, webOptions, lines, total, toggleService, updateWebOption } = useBudgetCalculator();

  function handleRequest(client: Client) {
    const budget = createBudget(client, lines, selectedIds.includes("web") ? webOptions : null);
    saveBudget(budget);
    navigate(`/budget/${budget.id}`);
  }
  return (
    <>
      <Hero />

      <ul className="mt-8 flex flex-col gap-4">
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            checked={selectedIds.includes(service.id)}
            onToggle={toggleService}
          >
            {service.id === "web" && (
              <div className="flex flex-col gap-3 md:ml-auto md:w-80">
                <NumberStepper
                  id="web-pages"
                  label={texts.webOptions.pages}
                  value={webOptions.pages}
                  min={WEB_PRICING.minPages}
                  onChange={(value) => updateWebOption("pages", value)}
                  helpText={texts.help.pages.replace("{price}", String(WEB_PRICING.pricePerPage))}
                />
                <NumberStepper
                  id="web-languages"
                  label={texts.webOptions.languages}
                  value={webOptions.languages}
                  min={WEB_PRICING.minLanguages}
                  onChange={(value) => updateWebOption("languages", value)}
                  helpText={texts.help.languages.replace("{price}", String(WEB_PRICING.pricePerLanguage))}
                />
              </div>
            )}
          </ServiceCard>
        ))}
      </ul>
      <BudgetSummary lines={lines} total={total} />
      <ClientForm hasServices={selectedIds.length > 0} onSubmit={handleRequest} />
      <hr className="my-12 border-t-2 border-dashed border-gray-300" />
      <BudgetHistory />
    </>
  );
}
