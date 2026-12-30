# Daybreak

A standalone React weather dashboard for repeatable frontend tasks. The three cities use fixed sample data.

## Local setup

Use Node 24 and Google Chrome. Run `npm ci`, then `npm run dev -- --port 3139 --webpack`. Open http://127.0.0.1:3139.

## Scenario 1 · Forecast units

Click °F in Tehran. The current temperature changes to 68°F but the forecast incorrectly shows 24°F, 18°F and 15°F. The expected forecast is 75°F, 64°F and 59°F. Switching cities and returning to Celsius should preserve correct values.

Run `npm run typecheck` and `npm run check:forecast` in another terminal. The browser check intentionally fails at the initial weather revision. Use a fresh checkout for each attempt.
