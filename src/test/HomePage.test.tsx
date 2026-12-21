import { render, screen,within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import texts from "../config/texts.json";
import HomePage from "../pages/HomePage";
import { MemoryRouter } from "react-router";

function renderHomePage() {
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

describe("Home page budget calculator", () => {
  it("starts with a total of 0 €", () => {
    renderHomePage();

    expect(screen.getByRole("status")).toHaveTextContent("0 €");
  });

  it("adds the price of a selected service", async () => {
    renderHomePage();

    await userEvent.click(screen.getByRole("checkbox", { name: /seo/i }));

    expect(screen.getByRole("status")).toHaveTextContent("300 €");
  });

  it("shows the Web options only when Web is selected", async () => {
    renderHomePage();

    expect(screen.queryByLabelText(texts.webOptions.pages)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));

    expect(screen.getByLabelText(texts.webOptions.pages)).toBeInTheDocument();
  });

  it("updates the total when a page is added", async () => {
    renderHomePage();

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));
    await userEvent.click(screen.getByRole("button", { name: /increase number of pages/i }));

    expect(screen.getByRole("status")).toHaveTextContent("590 €");
  });

  it("does not allow fewer pages than the minimum", async () => {
    renderHomePage();

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));

    expect(screen.getByRole("button", { name: /decrease number of pages/i })).toBeDisabled();
  });
  it("shows errors when the form is sent empty", async () => {
    renderHomePage();

    await userEvent.click(screen.getByRole("button", { name: texts.form.submit }));

    expect(screen.getByText(texts.form.errors.nameRequired)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(texts.form.errors.noServices);
  });
  it("moves the focus to the first invalid field", async () => {
    renderHomePage();

    await userEvent.type(screen.getByLabelText(texts.form.name), "Ona Costa");
    await userEvent.click(screen.getByRole("button", { name: texts.form.submit }));

    expect(screen.getByLabelText(texts.form.phone)).toHaveFocus();
  });
  it("opens and closes the help for the number of pages", async () => {
    renderHomePage();

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));
    await userEvent.click(screen.getByRole("button", { name: `${texts.help.open}: ${texts.webOptions.pages}` }));

    const dialog = screen.getByRole("dialog", { name: texts.webOptions.pages, hidden: true });
    expect(dialog).toHaveAttribute("open");
    expect(dialog).toHaveTextContent("30 €");

    await userEvent.click(within(dialog).getByRole("button", { name: texts.help.close }));

    expect(dialog).not.toHaveAttribute("open");
  });
});
