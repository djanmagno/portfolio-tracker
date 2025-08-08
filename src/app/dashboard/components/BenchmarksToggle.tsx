"use client";

export function BenchmarksToggle() {
  const items = [
    { id: "spy", label: "SPY" },
    { id: "qqq", label: "QQQ" },
    { id: "btc", label: "BTC" },
    { id: "eth", label: "ETH" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map((item) => (
        <label key={item.id} className="inline-flex items-center gap-2 text-xs">
          <input type="checkbox" className="h-4 w-4" />
          <span className="text-muted-foreground">{item.label}</span>
        </label>
      ))}
    </div>
  );
}

export default BenchmarksToggle;


