# SpecTiller Demo

A public React and Next.js test project for repeatable frontend tasks. The initial revision intentionally retains a stale GitHub URL error in the project form.

## Scenario 1 · Clear the stale URL error

Submit an invalid repository URL. Renaming the project should preserve the error. Editing the URL should clear it without submitting or losing either field. A second invalid submission should show the error again.

## Run locally

Use Node 24, npm and Google Chrome. Install dependencies with `npm ci` and start the app with `npm run dev -- --port 3139 --webpack`. In another terminal run `npm run typecheck` and `npm run check:form`. The form check fails on the initial revision and should pass after the fix.

Use a fresh checkout of the initial commit to repeat the scenario. The app creates its own ignored SQLite database.
