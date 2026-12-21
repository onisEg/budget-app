import texts from "../config/texts.json";
import HelpButton from "./HelpButton";

interface NumberStepperProps {
  id: string;
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
  helpText?: string;
}

export default function NumberStepper({ id, label, value, min, onChange, helpText }: NumberStepperProps) {
  function update(next: number) {
    onChange(Number.isNaN(next) ? min : Math.max(min, Math.floor(next)));
  }

  const buttonClass =
    "size-8 rounded-full border border-gray-400 font-bold hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="text-sm font-medium">
          {label}fd
        </label>
        {helpText && <HelpButton title={label} description={helpText} />}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => update(value - 1)}
          disabled={value <= min}
          aria-label={`${texts.webOptions.decrease} ${label}`}
        >
          −
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          value={value}
          onChange={(event) => update(event.target.valueAsNumber)}
          className="w-14 rounded-md border border-gray-400 py-1 text-center"
        />
        <button
          type="button"
          className={buttonClass}
          onClick={() => update(value + 1)}
          aria-label={`${texts.webOptions.increase} ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}
