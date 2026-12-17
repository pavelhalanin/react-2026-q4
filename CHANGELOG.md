# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Reading search value on submit

- **Did:** Discussed how to get the search input value when the form is submitted in `src/components/Search/Search.tsx`.
- **Options considered:** (1) Read the value on submit via `new FormData(event.currentTarget).get("search")` (uncontrolled). (2) Store the value in `useState` and bind it to the input (controlled). Criteria/reading: `docs/TASK.md` Feature 2 (search input requirement) and `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Chose `new FormData`, because on `<form onSubmit={onSubmit}>` I can get all form data that has a `name` parameter (`<input type="search" name="search" />`).
- **Concepts explained:** `SubmitEvent` typing in React 19; `event.currentTarget` vs `event.target`; spreading props in JSX (`{...props}`); `key` for list items.
- **TODO:** Check this choice against Feature 2 in `docs/TASK.md` (it states the search input should be controlled via `useState`); decide how to reconcile before implementing the search input.

## 2026-12-14 — Search input switched to controlled `useState`

- **Did:** Changed the city search input in `src/components/Search/Search.tsx` to a controlled input: value kept in `useState` (`search`), bound with `value={search}` and updated via `onChange`. Removed the `FormData` read and the now-unused `name` attribute.
- **Options considered:** uncontrolled (`FormData` on submit) vs controlled (`useState`). Criteria/reading: `docs/TASK.md` Feature 2; `docs/hooks.md` → Basic Hooks (`useState`).
- **Decision & justification:** Declined by student — chose the controlled `useState` approach, but no reason was given. Justification still owed.
- **Concepts explained:** controlled vs uncontrolled inputs; ownership of the value (`value` + `onChange` makes state the source of truth).
- **TODO:** Student to add a one-line justification for switching to `useState`.

## 2026-12-14 — Error Boundary design & recovery

- **Did:** Settled the Error Boundary design: boundary at the app root (wrapping the providers + `Search` in `App.tsx`), fallback rendered via `DangerAlert`, test trigger via `ThrowButton` (throws during its own render), and logging in `componentDidCatch`. Recovery: a "try again" control in the fallback that resets the boundary state instead of reloading the page.
- **Options considered:** recovery approaches — (A) "Try again" in fallback that resets boundary state; (B) reload the page; (C) no in-app recovery, manual browser reload. Criteria: can the user return without a full reload, what is shown vs logged, testability. Reading: `docs/TASK.md` Feature 7; Error Boundary link in `docs/README.md`.
- **Decision & justification:** Chose A — the task doesn't explicitly require a cancel/recovery button, but it's better to have one so the page doesn't have to be reloaded.
- **Concepts explained:** boundaries catch errors thrown during render/lifecycle, but not in event handlers; throwing in `onClick` would escape the boundary; on catch the subtree unmounts, so recovery requires resetting the boundary state.
- **TODO:** Done — added `handleReset` (sets `errorBoundary: null`) and a "Try again" button in the fallback; verified in the browser (trigger → fallback → reset → app works without reload). Left: drop the redundant `setState` in `componentDidCatch`.

## 2026-12-14 — Saved-locations state tool: `useReducer`

- **Did:** Started the saved-locations collection (Feature 4) as a `useReducer`-based hook `src/hook/useSavedCountries/useSavedCountries.ts` with a `SavedCountry` item and `ADD`/`REMOVE`/`UPDATE` actions.
- **Options considered:** `useState` vs `useReducer` for the collection; criteria — consistency of add/remove/refetch as it changes, expressing the per-item `idle → loading → success/error` lifecycle, unit-testability of the update logic. Reading: `docs/hooks.md` → Basic Hooks (`useState`) and Advanced Hooks (`useReducer`); `docs/TASK.md` Feature 4.
- **Decision & justification:** Declined by student — chose `useReducer`, but no reason was given despite being asked. Justification still owed.
- **Concepts explained:** what a reducer is and why it helps (centralized pure transitions, testable in isolation); where the collection state lives (a provider/hook like `CountriesState`); the fixed `SavedLocation` shape from the task.
- **TODO:** Fix the `payload: id` type error; align the item shape with `SavedLocation` (units/status/error/weather, `id: string`); add per-item refetch + lifecycle actions; wire persistence via `useLocalStorage` (hook shape A/B/C still open).
