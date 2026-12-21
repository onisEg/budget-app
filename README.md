# Budget: digital services quote generator

Web app that lets potential clients build a quote for digital services (SEO, Ads and Web), see a detailed price while they choose, and save, find and share their budgets.

**Live demo:** https://budget-app-zad7.vercel.app
**Kanban board:** https://trello.com/b/AWXhPYGz/budget

![Budget app screenshot](docs/screenshot.png)

## Features

| Level | Feature |
|---|---|
| 1 | Select one or more services and see the total update instantly |
| 1 | Configure the Web service with pages and languages |
| 1 | Help dialog explaining the price of pages and languages |
| 1 | Price breakdown for each selected service |
| 1 | Client form with validation and clear error messages |
| 1 | Each budget gets a unique ID and its own detail page |
| 2 | History saved in the browser, with links to each budget |
| 2 | Search by client name, ignoring upper case and accents |
| 2 | Filter by service and sort by date, amount or name |
| 3 | Share link that opens the full budget on any device |
| 3 | PDF export without buttons or navigation |

### UX and accessibility improvements

- Price breakdown, not only the total
- Empty states and "not found" pages with a way back
- Error messages next to each field, linked with `aria-describedby`
- Total and search results announced to screen readers (`role="status"`)
- Selected services shown with a border **and** a text change, not by colour alone
- Full keyboard navigation and semantic HTML (`nav`, `main`, `article`, `dl`, `time`)
- Mobile first, with breakpoints at `md` (768px) and `lg` (1024px)
- Focus moves to the first invalid field after submitting the form
- Help dialogs that close with Escape and return the focus to their button
- Secondary pages are lazy loaded, so the first page loads faster
- Layout based on the mockups: hero, prices aligned in one column, and the history below the form

## Pricing rules

| Service | Price |
|---|---|
| SEO | 300 € |
| Ads | 400 € |
| Web | 500 € + (pages + languages) × 30 € |

Prices and all UI texts live in [`src/config/services.json`](src/config/services.json) and [`src/config/texts.json`](src/config/texts.json), so they can change without touching the code.

## Tech stack

| Tool | Why |
|---|---|
| React 19 + TypeScript | Components and type safety |
| Vite | Fast development server and build |
| Tailwind CSS 4 | Mobile-first, responsive styles |
| React Router 7 | Pages and a unique URL for each budget |
| Vitest + Testing Library | Unit, component and integration tests |
| Vercel | Automatic deployment from `main` |

No backend, HTTP client or PDF library is needed: budgets are stored in `localStorage`, as the briefing allows for the MVP, and the PDF uses the browser's print dialog.

## Getting started

Requires Node.js 20.19 or later.

```bash
git clone https://github.com/onisEg/budget-app.git
cd budget-app
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Check types and build for production |
| `npm run lint` | Check code quality |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests on every change |
| `npm run test:coverage` | Run tests with a coverage report |

## Project structure

```text
docs/              Briefing, analysis, user stories, diagrams, client questions
features/          Gherkin scenarios
src/
  components/      Reusable UI components
  config/          Prices, services and UI texts (JSON)
  hooks/           Custom hooks with page state and logic
  pages/           One component per route
  services/        localStorage access
  test/            Tests and test setup
  types/           TypeScript types
  utils/           Pure functions: pricing, validation, filters, share links
```

### How the code is organised

```text
config (JSON) → utils (pure functions) → hooks (state) → pages → components (display)
                                   services (storage) ↗
```

- **utils** have no React code, so they are easy to test and reuse.
- **hooks** keep state and logic out of the components.
- **components** receive data through props and only display it.
- **services** are the only place that talks to storage, so a backend could replace `localStorage` by changing one file.

## Testing

- 53 tests across unit, component and integration levels.
- Scenarios are written in Gherkin in [`features/`](features) and each one maps to tests.
- The price calculation was built with TDD: the tests were committed before the code.

```bash
npm run test:coverage
```

## Git workflow

Git Flow with pull requests:

- `main`: released versions, deployed to Vercel
- `develop`: integration branch
- `feature/*`, `docs/*`, `chore/*`: one branch per task, merged into `develop` through a pull request
- Releases are pull requests from `develop` to `main`

## Documentation

- [Briefing (Annex 1)](docs/annex-1-projecte-2-briefing.md)
- [Requirements analysis](docs/01-requirements-analysis.md)
- [User stories](docs/02-user-stories.md)
- [Diagrams: user flow, data model, architecture](docs/03-diagrams.md)
- [Questions for the client](docs/client-questions.md)
- [Technical report](docs/technical-report.md)

## Known limitations

- Budgets are saved per browser, so the history is not shared between devices.
- Share links contain the client's details in the URL.
- A backend with a database would solve both; the storage service is ready to be replaced.