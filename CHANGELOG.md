# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Reading search value on submit

- **Did:** Discussed how to get the search input value when the form is submitted in `src/components/Search/Search.tsx`.
- **Options considered:** (1) Read the value on submit via `new FormData(event.currentTarget).get("search")` (uncontrolled). (2) Store the value in `useState` and bind it to the input (controlled). Criteria/reading: `docs/TASK.md` Feature 2 (search input requirement) and `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Chose `new FormData`, because on `<form onSubmit={onSubmit}>` I can get all form data that has a `name` parameter (`<input type="search" name="search" />`).
- **Concepts explained:** `SubmitEvent` typing in React 19; `event.currentTarget` vs `event.target`; spreading props in JSX (`{...props}`); `key` for list items.
- **TODO:** Check this choice against Feature 2 in `docs/TASK.md` (it states the search input should be controlled via `useState`); decide how to reconcile before implementing the search input.
