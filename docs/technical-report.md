# Technical report

## Summary

Budget is a single-page application that calculates quotes for digital services (SEO, Ads and Web). It covers the three levels of the brief: a detailed price calculation with a client form (level 1), a searchable history (level 2) and budgets shared by link or exported to PDF (level 3).

- **Live demo:** https://budget-app-zad7.vercel.app
- **Repository:** https://github.com/onisEg/budget-app
- **Kanban board:** https://trello.com/b/AWXhPYGz/budget

## Process

1. **Analysis.** I compared the briefing with the mockups, listed the gaps and contradictions, and wrote them as [questions for the client](client-questions.md). The mockup totals did not match the pricing formula, so I followed the formula in the briefing.
2. **User stories and Gherkin.** I turned the requirements into 11 user stories with acceptance criteria, and the key ones into Gherkin scenarios in `features/`.
3. **Kanban.** Each user story is a Trello card with its acceptance criteria as a checklist. Cards moved from Backlog to Done with each pull request.
4. **One feature per branch.** Each feature was built on its own branch, tested, merged into `develop` through a pull request, and released to `main`.

## Key decisions

| Decision | Reason | Alternative considered |
|---|---|---|
| React with TypeScript | TypeScript catches wrong service ids and missing fields while writing code | Plain JavaScript: faster to start, but errors appear later |
| Prices and texts in JSON | The briefing asks for content that changes without a developer | Constants in the code |
| Pure functions in `utils/` | Price, validation and filter logic is easy to test and reuse | Logic inside components |
| Custom hook `useBudgetCalculator` | Keeps state and logic out of the page, which only displays | `useState` directly in the page |
| `localStorage` through a service | The briefing allows local persistence for the MVP; the service can be swapped for an API | `json-server`, which does not run on Vercel |
| Budget data inside the share link | The link opens on any device without a backend | A database, which needs a server and authentication |
| Price stored inside each budget | Old budgets keep their price if prices change later | Recalculating the price when a budget is opened |
| PDF through the print dialog | No extra dependency; print styles hide buttons and navigation | A PDF library such as jsPDF |
| No HTTP client | There is no backend to call; the browser's `fetch` would be enough later | axios |
| Tailwind CSS | Mobile-first utilities and consistent spacing and colours | CSS Modules |

## Architecture

```text
config (JSON) → utils (pure functions) → hooks (state) → pages → components (display)
                                   services (storage) ↗
```

See the [diagrams](03-diagrams.md) for the user flow, data model and architecture.

## Testing strategy

- **Unit tests** for pure functions: pricing, validation, filters, share links and storage.
- **Component tests** for each page: what the user sees after each action.
- **Integration test** for the full journey: select a service, fill in the form and open the budget page.
- **TDD** for the price calculation: the tests were written from the Gherkin examples and committed before the code.
- Tests find elements by role and label, the same way a screen reader does, so they also check accessibility.

Result: 53 tests passing.

## Accessibility and responsive design

- Semantic HTML: `nav`, `main`, `article`, `section`, `dl`, `time`
- Every input has a label; errors are linked with `aria-describedby` and `aria-invalid`
- `role="status"` announces the total, search results and copy confirmation
- Selected services change border **and** text, not only colour
- Full keyboard use: checkboxes, steppers, form and filters
- Mobile first, with breakpoints at `md` and `lg`

## Problems and solutions

| Problem | Solution |
|---|---|
| Mockup totals did not match the formula | Followed the briefing formula and asked the client |
| A test failed because one page still had the old Catalan text | The test caught a text I had missed; I moved all texts to `texts.json` |
| Reloading `/history` on Vercel returned 404 | Added `vercel.json` rewrites so every route serves `index.html` |
| The site did not update after merging a feature | The release pull request to `main` was still open; I learned to merge it by number |
| The `coverage` report was committed by mistake | Added `coverage` to `.gitignore` and removed it from Git with `git rm --cached` |
| OneDrive locked files during Git operations | Paused syncing; projects should live outside synced folders |
| The copy test failed in the test environment | jsdom has no clipboard, so I mocked it and added a test for the failure case too |

## Lessons learned

<!-- Rewrite this section in your own words. -->

- Writing user stories and Gherkin first made it clear what "done" means for each feature.
- Small pure functions are much easier to test than logic inside components.
- Tests are most useful when changing code later: they caught mistakes I did not see.
- Small commits and one branch per feature make it easy to find and undo a problem.
- Checking `git status` before every commit avoids committing the wrong files.

## Next steps

- A backend with a database, so the history is shared by the sales team
- User accounts so only the sales team can see the history
- Share links with an ID only, instead of the client's details in the URL
- Catalan and Spanish translations using the existing texts file