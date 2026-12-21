import { useId, useRef } from "react";
import texts from "../config/texts.json";

interface HelpButtonProps {
  title: string;
  description: string;
}

export default function HelpButton({ title, description }: HelpButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`${texts.help.open}: ${title}`}
        className="size-6 rounded-full border border-gray-400 text-sm font-bold hover:bg-gray-100"
      >
        i
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto max-w-sm rounded-2xl p-6 backdrop:bg-black/50"
      >
        <h2 id={titleId} className="text-xl font-bold">
          {title}
        </h2>
        <p className="mt-2">{description}</p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="mt-4 rounded-md bg-brand px-4 py-2 font-semibold text-white"
        >
          {texts.help.close}
        </button>
      </dialog>
    </>
  );
}
