import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import App from "../App";
import texts from "../config/texts.json";

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe("App navigation", () => {
  it("shows the home page at the root path", () => {
    renderAt("/");

    expect(screen.getByRole("heading", { name: texts.home.title })).toBeInTheDocument();
  });

  it("opens the history from the menu", async () => {
    renderAt("/");

    await userEvent.click(screen.getByRole("link", { name: texts.navigation.history }));
    expect(await screen.findByRole("heading", { name: texts.history.title })).toBeInTheDocument();
  });

  it("creates a budget and opens its detail page", async () => {
    renderAt("/");

    await userEvent.click(screen.getByRole("checkbox", { name: /seo/i }));
    await userEvent.type(screen.getByLabelText(texts.form.name), "Ona Costa");
    await userEvent.type(screen.getByLabelText(texts.form.phone), "666 666 666");
    await userEvent.type(screen.getByLabelText(texts.form.email), "ona.costa@gmail.com");
    await userEvent.click(screen.getByRole("button", { name: texts.form.submit }));

    expect(await screen.findByRole("heading", { name: texts.detail.title })).toBeInTheDocument();
    expect(await screen.findByText("Ona Costa")).toBeInTheDocument();
  });
  it("shows the not found page for an unknown path", async () => {
    renderAt("/unknown");

    expect(await screen.findByRole("heading", { name: texts.notFound.title })).toBeInTheDocument();
  });
});
