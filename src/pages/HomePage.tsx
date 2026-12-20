import ServiceCard from "../components/ServiceCard";
import { SERVICES } from "../config/services";
import texts from "../config/texts.json";
import { useBudgetCalculator } from "../hooks/useBudgetCalculator";

export default function HomePage() {
  const { selectedIds, total, toggleService } = useBudgetCalculator();

  return (
    <>
      <h1 className="text-3xl font-bold">{texts.home.title}</h1>

      <ul className="mt-8 flex flex-col gap-4">
        {SERVICES.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            checked={selectedIds.includes(service.id)}
            onToggle={toggleService}
          />
        ))}
      </ul>

      <p className="mt-8 text-2xl font-bold">Total: {total} €</p>
    </>
  );
}
