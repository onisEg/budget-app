import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import texts from "../config/texts.json";
import HomePage from "../pages/HomePage";

describe("Home page budget calculator", () => {
  it("starts with a total of 0 €", () => {
    render(<HomePage />);

    expect(screen.getByRole("status")).toHaveTextContent("0 €");
  });

  it("adds the price of a selected service", async () => {
    render(<HomePage />);

    await userEvent.click(screen.getByRole("checkbox", { name: /seo/i }));

    expect(screen.getByRole("status")).toHaveTextContent("300 €");
  });

  it("shows the Web options only when Web is selected", async () => {
    render(<HomePage />);

    expect(screen.queryByLabelText(texts.webOptions.pages)).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));

    expect(screen.getByLabelText(texts.webOptions.pages)).toBeInTheDocument();
  });

  it("updates the total when a page is added", async () => {
    render(<HomePage />);

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));
    await userEvent.click(screen.getByRole("button", { name: /increase number of pages/i }));

    expect(screen.getByRole("status")).toHaveTextContent("590 €");
  });

  it("does not allow fewer pages than the minimum", async () => {
    render(<HomePage />);

    await userEvent.click(screen.getByRole("checkbox", { name: /web/i }));

    expect(screen.getByRole("button", { name: /decrease number of pages/i })).toBeDisabled();
  });
});
