"use client";

export function AssetForm() {
  return (
    <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Asset Class</span>
        <select className="rounded-md border px-3 py-2">
          <option>Equity</option>
          <option>Bond</option>
          <option>Crypto</option>
          <option>Cash</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Symbol</span>
        <input type="text" placeholder="AAPL" className="rounded-md border px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Name</span>
        <input type="text" placeholder="Apple Inc." className="rounded-md border px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Currency</span>
        <select className="rounded-md border px-3 py-2">
          <option>EUR</option>
          <option>USD</option>
          <option>BRL</option>
        </select>
      </label>
      <div className="sm:col-span-2 lg:col-span-3">
        <button type="button" className="inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">
          Save
        </button>
      </div>
    </form>
  );
}

export default AssetForm;


