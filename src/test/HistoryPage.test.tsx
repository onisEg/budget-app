import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import texts from "../config/texts.json";
import HistoryPage from "../pages/HistoryPage";
import { saveBudget } from "../services/budgetStorage";
import type { BudgetLine, Client } from "../types/budget";
import { createBudget } from "../utils/createBudget";

function saveTestBudget(name: string, lines: BudgetLine[]) {
  const client: Client = { name, phone: "666 666 666", email: "test@example.com" };
  saveBudget(createBudget(client, lines, null));
}

function renderHistoryPage() {
  render(
    <MemoryRouter>
      <HistoryPage />
    </MemoryRouter>,
  );
}

function cardNames() {
  return screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
}

describe("History page", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows a helpful message when there are no budgets", () => {
    renderHistoryPage();

    expect(screen.getByText(texts.history.empty)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: texts.history.createFirst })).toBeInTheDocument();
  });

  describe("with saved budgets", () => {
    beforeEach(() => {
      saveTestBudget("Ona Costa", [
        { id: "web", name: "Web", price: 680 },
        { id: "seo", name: "SEO", price: 300 },
      ]);
      saveTestBudget("Joan Farrés", [
        { id: "ads", name: "Ads", price: 400 },
        { id: "seo", name: "SEO", price: 300 },
      ]);
    });

    it("lists every budget with a link to its detail", () => {
      renderHistoryPage();

      expect(cardNames()).toHaveLength(2);
      expect(screen.getByRole("link", { name: "Ona Costa" })).toHaveAttribute(
        "href",
        expect.stringContaining("/budget/"),
      );
    });

    it("searches by client name ignoring accents", async () => {
      renderHistoryPage();

      await userEvent.type(screen.getByLabelText(texts.history.search), "farres");

      expect(cardNames()).toEqual(["Joan Farrés"]);
      expect(screen.getByRole("status")).toHaveTextContent("1");
    });

    it("shows a message when nothing matches", async () => {
      renderHistoryPage();

      await userEvent.type(screen.getByLabelText(texts.history.search), "Maria");

      expect(screen.getByText(texts.history.noResults)).toBeInTheDocument();
    });

    it("filters by service", async () => {
      renderHistoryPage();

      await userEvent.selectOptions(screen.getByRole("combobox", { name: /^service/i }), "web");

      expect(cardNames()).toEqual(["Ona Costa"]);
    });

    it("sorts by amount", async () => {
      renderHistoryPage();

      await userEvent.selectOptions(screen.getByRole("combobox", { name: /^sort by/i }), "amount");

      expect(cardNames()).toEqual(["Ona Costa", "Joan Farrés"]);
    });
  });
});
