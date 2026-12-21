import type { ReactNode } from "react";
import { CURRENCY } from "../config/services";
import texts from "../config/texts.json";
import type { Service, ServiceId } from "../types/budget";

interface ServiceCardProps {
  service: Service;
  checked: boolean;
  onToggle: (id: ServiceId) => void;
  children?: ReactNode;
}

export default function ServiceCard({ service, checked, onToggle, children }: ServiceCardProps) {
  const checkboxId = `service-${service.id}`;

  return (
    <li className={`rounded-2xl border-2 bg-white p-5 shadow-md ${checked ? "border-brand" : "border-transparent"}`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold">{service.name}</h3>
          <p className="text-sm text-gray-600">{service.description}</p>
        </div>

        <p className="text-3xl font-extrabold">
          {service.price} {CURRENCY}
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor={checkboxId}>
            {checked ? texts.services.added : texts.services.add}
            <span className="sr-only"> {service.name}</span>
          </label>
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            onChange={() => onToggle(service.id)}
            className="size-5 accent-brand"
          />
        </div>
      </div>

      {checked && children && <div className="mt-4 border-t pt-4">{children}</div>}
    </li>
  );
}
