Product: Investment Portfolio Tracker (personal dashboard)
Users: Single account (you) with shared access for your wife (same account, multiple devices).
MVP vs Full: MVP first.

1) Problem
You want a personal dashboard to see consolidated performance of your portfolio across stocks/ETFs, crypto, cash, and custom/manual assets, with EOD prices, EUR/USD/BRL conversion, and simple allocation + P/L analytics. No tax-lot accounting (for now). Lightweight alerts for allocation drift.

2) Goals (MVP)
Record buy/sell transactions (per asset; fees optional later).

Fetch end-of-day prices (5y history) for stocks/ETFs + crypto.

Maintain cash balances and custom/manual assets (manually priced).

Convert portfolio to EUR base with switches for USD/BRL.

Show Current Value, P/L (abs & %), Allocation by asset & asset class, Cumulative return, Benchmarks (VT, VOO, BTC, and inflation lines for BRL/EUR/USD).

Alert: allocation > target + drift (user sets target % + drift tolerance).

Auth: Google sign-in.

Responsive layout (mobile/desktop).

Export: CSV of holdings/transactions + PDF report.

3) Out of Scope (for MVP)
Dividends/airdrops/staking income (later).

Cost-basis methods (FIFO/LIFO) & realized gains.

Tax reports.

Intraday data, real-time websockets.

4) Data Sources (MVP)
Crypto prices: CoinGecko (free).

Stocks/ETFs EOD: Alpha Vantage (free tier) or Yahoo alt via Alpha Vantage; 5y history supported.

FX (EUR/USD/BRL): ECB (EUR base) + ExchangeRate.host (fallback) (free).

Benchmarks:

VT (NYSEARCA:VT), VOO (NYSEARCA:VOO) via Alpha Vantage.

BTC via CoinGecko.

Inflation lines (YoY or index): simplified via public CPI endpoints later; for MVP, allow manual CPI values per currency (monthly) to draw a line (automate later).

5) Success Metrics
Add ≥ 20 transactions without errors.

Dashboard loads < 2.5s on desktop, < 4s on mobile (cold start excluded).

Export CSV/PDF works.

Allocation drift alert triggers correctly when target breached.

6) Constraints
Free-tier friendly only.

Deploy on Vercel.

Cloud DB for persistence.

Base currency: EUR (toggleable to USD/BRL).
