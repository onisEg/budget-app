import { useRef, useState, type FormEvent } from "react";
import texts from "../config/texts.json";
import type { Client } from "../types/budget";
import { validateClient, type ClientErrors } from "../utils/validation";

const EMPTY_CLIENT: Client = { name: "", phone: "", email: "" };

const FIELDS = [
  { key: "name", label: texts.form.name, type: "text", autoComplete: "name" },
  { key: "phone", label: texts.form.phone, type: "tel", autoComplete: "tel" },
  { key: "email", label: texts.form.email, type: "email", autoComplete: "email" },
] as const;

interface ClientFormProps {
  hasServices: boolean;
  onSubmit: (client: Client) => void;
}

export default function ClientForm({ hasServices, onSubmit }: ClientFormProps) {
  const [client, setClient] = useState<Client>(EMPTY_CLIENT);
  const [errors, setErrors] = useState<ClientErrors>({});
  const [formError, setFormError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors = validateClient(client);
    setErrors(newErrors);
    setFormError(hasServices ? "" : texts.form.errors.noServices);

    const firstInvalidField = FIELDS.find((field) => newErrors[field.key]);
    if (firstInvalidField) {
      formRef.current?.querySelector<HTMLInputElement>(`#client-${firstInvalidField.key}`)?.focus();
    }

    if (!hasServices || Object.keys(newErrors).length > 0) {
      return;
    }

    onSubmit(client);
    setClient(EMPTY_CLIENT);
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-8 rounded-2xl bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold">{texts.form.title}</h2>

      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start">
        {FIELDS.map((field) => {
          const inputId = `client-${field.key}`;
          const errorId = `${inputId}-error`;
          const error = errors[field.key];

          return (
            <div key={field.key} className="flex flex-col gap-1 md:flex-1">
              <label htmlFor={inputId} className="text-sm font-medium">
                {field.label}
              </label>
              <input
                id={inputId}
                type={field.type}
                autoComplete={field.autoComplete}
                value={client[field.key]}
                onChange={(event) => setClient({ ...client, [field.key]: event.target.value })}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="rounded-md border border-gray-400 px-3 py-2"
              />
              {error && (
                <p id={errorId} className="text-sm text-red-700">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <button type="submit" className="rounded-md bg-brand px-5 py-2 font-semibold text-white md:mt-6">
          {texts.form.submit}
        </button>
      </div>

      {formError && (
        <p role="alert" className="mt-4 text-red-700">
          {formError}
        </p>
      )}
    </form>
  );
}
