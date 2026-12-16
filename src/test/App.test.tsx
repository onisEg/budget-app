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

    expect(screen.getByRole("heading", { name: texts.history.title })).toBeInTheDocument();
  });

  it("shows the not found page for an unknown path", () => {
    renderAt("/unknown");

    expect(screen.getByRole("heading", { name: texts.notFound.title })).toBeInTheDocument();
  });
});
