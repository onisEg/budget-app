import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import texts from "../config/texts.json";
import BudgetDetailPage from "../pages/BudgetDetailPage";
import { saveBudget } from "../services/budgetStorage";
import type { Budget } from "../types/budget";
import { createShareUrl } from "../utils/shareLink";

const BUDGET: Budget = {
  id: "abc-123",
  createdAt: "2026-12-21T10:00:00.000Z",
  client: { name: "Joan Farrés", phone: "666 666 666", email: "joan@example.com" },
  lines: [{ id: "seo", name: "SEO", price: 300 }],
  webOptions: null,
  total: 300,
};

function renderDetail(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/budget/:id" element={<BudgetDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

function sharePath(budget: Budget) {
  const url = new URL(createShareUrl(budget, "http://localhost"));
  return url.pathname + url.search;
}
function mockClipboard(writeText: () => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
}

describe("Budget detail page", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows a budget saved on this device", () => {
    saveBudget(BUDGET);
    renderDetail(`/budget/${BUDGET.id}`);

    expect(screen.getByText("Joan Farrés")).toBeInTheDocument();
  });

  it("shows a shared budget on another device", () => {
    renderDetail(sharePath(BUDGET));

    expect(screen.getByText("Joan Farrés")).toBeInTheDocument();
  });
  it("confirms when the share link is copied", async () => {
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    saveBudget(BUDGET);
    renderDetail(`/budget/${BUDGET.id}`);

    await userEvent.click(screen.getByRole("button", { name: texts.share.copy }));

    expect(await screen.findByText(texts.share.copied)).toBeInTheDocument();
  });

  it("shows the link to copy by hand when copying fails", async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error("Permission denied")));
    saveBudget(BUDGET);
    renderDetail(`/budget/${BUDGET.id}`);

    await userEvent.click(screen.getByRole("button", { name: texts.share.copy }));

    expect(await screen.findByText(texts.share.copyError)).toBeInTheDocument();
    expect(screen.getByDisplayValue(/\/budget\/abc-123/)).toBeInTheDocument();
  });
      it("shows an error for a damaged link", () => {
        renderDetail(`/budget/${BUDGET.id}?data=%7B%22id`);

        expect(screen.getByRole("heading", { name: texts.detail.notFoundTitle })).toBeInTheDocument();
      });
});
