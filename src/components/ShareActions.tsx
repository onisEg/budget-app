import { useState } from "react";
import texts from "../config/texts.json";
import type { Budget } from "../types/budget";
import { createShareUrl } from "../utils/shareLink";

type CopyStatus = "idle" | "copied" | "error";

interface ShareActionsProps {
  budget: Budget;
}

export default function ShareActions({ budget }: ShareActionsProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const shareUrl = createShareUrl(budget, window.location.origin);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mt-6 print:hidden">
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={handleCopy} className="rounded-md bg-brand px-4 py-2 font-semibold text-white">
          {texts.share.copy}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-md border border-brand px-4 py-2 font-semibold text-brand"
        >
          {texts.share.pdf}
        </button>
      </div>

      <div role="status" className="mt-3 text-sm">
        {status === "copied" && texts.share.copied}
        {status === "error" && (
          <label className="flex flex-col gap-1">
            {texts.share.copyError}
            <input
              readOnly
              value={shareUrl}
              onFocus={(event) => event.target.select()}
              className="rounded-md border border-gray-400 px-3 py-2"
            />
          </label>
        )}
      </div>
    </div>
  );
}
