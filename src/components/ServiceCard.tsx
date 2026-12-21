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
    <li
      className={`rounded-2xl border-2 bg-white p-5 shadow-md transition-colors md:px-8 ${
        checked ? "border-brand" : "border-transparent"
      }`}
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 md:grid-cols-[1fr_9rem_7rem]">
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-xl font-bold">{service.name}</h3>
          <p className="text-sm text-gray-600">{service.description}</p>
        </div>

        <p className="text-3xl font-extrabold md:text-center">
          {service.price} <span className="text-base font-bold">{CURRENCY}</span>
        </p>

        <div className="flex items-center justify-end gap-2">
          <input
            id={checkboxId}
            type="checkbox"
            checked={checked}
            onChange={() => onToggle(service.id)}
            className="size-5 accent-brand"
          />
          <label htmlFor={checkboxId} className="text-sm font-medium">
            {checked ? texts.services.added : texts.services.add}
            <span className="sr-only"> {service.name}</span>
          </label>
        </div>
      </div>

      {checked && children && <div className="mt-4 border-t border-gray-200 pt-4">{children}</div>}
    </li>
  );
}
