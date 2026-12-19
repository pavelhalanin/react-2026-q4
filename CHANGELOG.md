# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Router choice

- **Did:** Recorded the router choice for the project (no routing code changed yet).
- **Options considered:** React Router vs TanStack Router. Criteria: coverage of task requirements (nested layout + Outlet, params, search params, navigation, 404), data-loading model, convenience/typing of URL params, learning cost, stack coherence, documentation. Reading: `docs/router.md` (Getting Started / API Reference), https://reactrouter.com/home, https://tanstack.com/router/latest.
- **Decision & justification:** React Router — chosen by the student because they are already familiar with it.
- **Concepts explained:** Trade-offs at a high level: React Router (mature, declarative or data-router API, large ecosystem) vs TanStack Router (strong focus on type-safe routes/search params, built-in data-loading model).
- **TODO:** Decide: data mode (loaders/actions) vs declarative approach in React Router; define URL schema (pagination/detail/search); then implement step by step.
