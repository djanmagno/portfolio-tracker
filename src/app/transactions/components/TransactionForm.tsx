"use client";

export function TransactionForm() {
  return (
    <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Date</span>
        <input type="date" className="rounded-md border px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Type</span>
        <select className="rounded-md border px-3 py-2">
          <option>Buy</option>
          <option>Sell</option>
          <option>Deposit</option>
          <option>Withdraw</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Symbol</span>
        <input type="text" placeholder="AAPL" className="rounded-md border px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Quantity</span>
        <input type="number" step="0.0001" className="rounded-md border px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground">Price</span>
        <input type="number" step="0.01" className="rounded-md border px-3 py-2" />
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
          Add
        </button>
      </div>
    </form>
  );
}

export default TransactionForm;


