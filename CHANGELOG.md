# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Router choice

- **Did:** Recorded the router choice for the project (no routing code changed yet).
- **Options considered:** React Router vs TanStack Router. Criteria: coverage of task requirements (nested layout + Outlet, params, search params, navigation, 404), data-loading model, convenience/typing of URL params, learning cost, stack coherence, documentation. Reading: `docs/router.md` (Getting Started / API Reference), https://reactrouter.com/home, https://tanstack.com/router/latest.
- **Decision & justification:** React Router — chosen by the student because they are already familiar with it.
- **Concepts explained:** Trade-offs at a high level: React Router (mature, declarative or data-router API, large ecosystem) vs TanStack Router (strong focus on type-safe routes/search params, built-in data-loading model).
- **TODO:** Decide: data mode (loaders/actions) vs declarative approach in React Router; define URL schema (pagination/detail/search); then implement step by step.

## 2026-12-20 — Router choice and history mode (restated by student)

- **Did:** Restated the router decisions in the log; no implementation code changed by me at this step.
- **Options considered:** React Router vs TanStack Router; `BrowserRouter` vs `HashRouter`. Criteria: API needed for the task (nested layouts, params, search params), available docs (`docs/router.md` → Getting Started / API Reference), and deployment target (GitHub Pages) with direct visits to nested URLs.
- **Decision & justification:** React Router — student: "React Router уже в package.json". HashRouter — student: "HashRouter выбран, чтобы отображать в GithubPages".
- **Concepts explained:** The router library and the history mode are separate choices: library = how routes are declared and matched; history mode = how the URL is represented in the address bar.
- **TODO:** Verify that direct visits to nested URLs and page reloads work on the deployed app.

## 2026-12-20 — URL schema for list and detail

- **Did:** Recorded the URL structure already present in the code (`/characters/:page` and `/characters/:page/:details`).
- **Options considered:** Path parameters (`/characters/:page/:details`) vs query parameters (`?page=2&details=1`). Criteria: shareable/bookmarkable links, back/forward behavior, and keeping visible state in sync with the URL. Reading: `docs/router.md` → URL values and Hooks (`useParams`, `useSearchParams`).
- **Decision & justification:** Student: "/characters/:page/ — отображает персонажей на странице page; /characters/:page/:details — отображает персонажей на странице page и отображает подробнее о персонаже справа по id = details".
- **Concepts explained:** The detail route is nested under the list route, so the list and the detail can render side by side through `Outlet`.
- **TODO:** Decide where the search query lives in the URL and how it interacts with the page number.

## 2026-12-20 — Data vs declarative mode in React Router

- **Did:** Removed obsolete router/config tests as part of the switch to declarative mode (student's edits). No implementation code changed by me at this step.
- **Options considered:** Data mode (route loaders/actions) vs declarative mode with component-driven fetching. Criteria: where loading/error state is handled, how the network is mocked in unit tests, and the size of this app. Reading: `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** Declarative mode — student: "в DataMode нельзя сделать loader для определенного fetch".
- **Concepts explained:** In data mode a loader belongs to a route and runs before that route renders; in declarative mode the component fetches its own data in an effect.
- **TODO:** Clarify what "loader для определенного fetch" means; rebuild unit tests for routing, pagination and the detail view under declarative mode. Choose the next implementation slice.
