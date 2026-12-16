# Requirements analysis

Sources: project kickoff, briefing (Annex 1) and mockups (Annex 2).

## Users

| User | Goal |
|---|---|
| Potential client | Get a clear price quickly, then review or share it |
| Sales team | Review generated budgets and the client details behind them |

## Pricing rules

| Service | Price |
|---|---|
| SEO | 300 € |
| Ads | 400 € |
| Web | 500 € + (pages + languages) × 30 € |

The total is the sum of the selected services. Prices and texts live in a JSON file, not in components.

Reference case from the mockup: Web with 1 page and 3 languages = 500 + (1 + 3) × 30 = **620 €**.

## Gaps and contradictions

| # | Finding | Working assumption (until the client confirms) |
|---|---|---|
| 1 | Mockup shows Ona Costa (Web, 4 pages, 2 languages + SEO) at 760 €. The formula gives 980 €. | The formula is right; mockup totals are sample data |
| 2 | Mockup shows Joan Farrés (Ads + SEO) at 400 €. The sum is 700 €. | Same as above |
| 3 | No minimum is given for pages and languages. | Minimum and default are 1 each, so Web starts at 560 € |
| 4 | The card shows 500 € for Web, but the lowest real price would be 560 €. | Keep 500 € as base price and show the extra cost in the breakdown |
| 5 | Mockups are in Catalan and say "llenguatges"; the briefing says "idiomes". | The UI is in English and uses "languages" (see decisions below) |
| 6 | All three services share the same description. | Write a specific text for each service in the JSON file |
| 7 | The kickoff asks for search and filter; the mockup shows search and sorting by date, amount and name. | Build search and sorting, plus a filter by service |
| 8 | The app is public, but the history contains personal data. | The MVP stores budgets in the user's own browser only |
| 9 | With browser storage, the sales team cannot see clients' budgets. | Accepted MVP limit; a shared database would solve it |
| 10 | There are no mockups for mobile, the budget detail page, errors or empty states. | We design them as UX improvements |
| 11 | The help dialog has no visible close button. | Add a close button and support the Escape key |

## Decisions

| Decision | Reason |
|---|---|
| React with TypeScript, built with Vite | Type errors are caught before running the app; fast development server |
| UI texts in English, stored in `src/config/texts.json` | English is the project language; texts change without touching components, and other languages can be added later |
| Budgets stored in `localStorage` for the MVP | The briefing allows local persistence for the first MVP; no backend is needed yet |

## Out of scope for the MVP

- User accounts and login
- Online payment
- Editing a budget after it is generated
