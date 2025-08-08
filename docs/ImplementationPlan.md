Workflow rule: Always follow the order below. After each stage, run locally, verify acceptance criteria, then commit.

Stage 0 – Project Setup
Tasks

Create Next.js app repo, add Tailwind, shadcn/ui, charting lib (Recharts).

Configure env loading, ESLint/Prettier.

Add /docs files and this plan.

Acceptance

npm run dev shows starter page.

Repo on GitHub.

Stage 1 – Auth, DB & Models
Tasks

Google sign-in (NextAuth or Firebase Auth).

Choose DB (Firestore or Supabase). Create collections/tables:

users

accounts (optional, tied to NextAuth)

assets (id, symbol, type: stock|etf|crypto|cash|custom, name, currency)

transactions (assetId, date, type: buy|sell, quantity, price, currency)

targets (assetClass targets in %)

settings (baseCurrency, driftTolerance, benchmark prefs, CPI manual entries)

snapshots (daily aggregates per user for performance caching)

Row-level security (if Supabase) / rules (if Firestore).

Acceptance

Sign in works; user doc is created on first login.

CRUD works for assets & transactions (UI can be basic form).

Data is per-user.

Stage 2 – Market & FX Integration
Tasks

Serverless API routes for:

/api/price/crypto?ids= → CoinGecko EOD/latest

/api/price/equity?symbol= → Alpha Vantage DAILY_ADJUSTED (cache)

/api/fx?base=EUR&to=USD,BRL → ECB + fallback (cache)

Add a simple Price Cache collection: prices (key: source+symbol+date).

Batch fetch missing history (5y) on-demand the first time an asset appears.

Acceptance

Adding AAPL/BTC populates their 5y history (cached).

FX conversion returns rates for EUR↔USD↔BRL.

API keys in .env.local, never hardcoded.
