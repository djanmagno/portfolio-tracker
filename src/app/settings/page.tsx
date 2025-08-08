"use client";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Base Currency</h2>
        <select className="rounded-md border px-3 py-2">
          <option>EUR</option>
          <option>USD</option>
          <option>BRL</option>
        </select>
      </div>

      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Drift Tolerance (%)</h2>
        <input type="number" step="0.5" placeholder="5" className="rounded-md border px-3 py-2" />
      </div>

      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Target Allocations</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: "equity", label: "Equities" },
            { id: "bonds", label: "Bonds" },
            { id: "crypto", label: "Crypto" },
            { id: "cash", label: "Cash" },
          ].map((a) => (
            <label key={a.id} className="grid gap-1 text-sm">
              <span className="text-muted-foreground">{a.label}</span>
              <input type="number" step="1" placeholder="25" className="rounded-md border px-3 py-2" />
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Benchmarks</h2>
        <div className="flex flex-wrap items-center gap-3">
          {[
            { id: "spy", label: "SPY" },
            { id: "qqq", label: "QQQ" },
            { id: "btc", label: "BTC" },
            { id: "eth", label: "ETH" },
          ].map((b) => (
            <label key={b.id} className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" className="h-4 w-4" />
              <span className="text-muted-foreground">{b.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">CPI Manual Entries</h2>
        <textarea placeholder="YYYY-MM,value per line" className="min-h-24 w-full rounded-md border px-3 py-2 text-sm" />
      </div>
    </div>
  );
}


