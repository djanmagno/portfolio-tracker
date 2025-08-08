const rows = [
  { date: "2025-01-02", type: "Buy", symbol: "AAPL", qty: 10, price: 190, currency: "USD" },
  { date: "2025-01-10", type: "Deposit", symbol: "", qty: 0, price: 1000, currency: "EUR" },
];

export function TransactionsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-muted-foreground">
            <th className="px-2 py-2 text-left font-medium">Date</th>
            <th className="px-2 py-2 text-left font-medium">Type</th>
            <th className="px-2 py-2 text-left font-medium">Symbol</th>
            <th className="px-2 py-2 text-right font-medium">Qty</th>
            <th className="px-2 py-2 text-right font-medium">Price/Amount</th>
            <th className="px-2 py-2 text-left font-medium">Currency</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b last:border-0">
              <td className="px-2 py-2">{r.date}</td>
              <td className="px-2 py-2">{r.type}</td>
              <td className="px-2 py-2">{r.symbol || "—"}</td>
              <td className="px-2 py-2 text-right">{r.qty}</td>
              <td className="px-2 py-2 text-right">{r.price}</td>
              <td className="px-2 py-2">{r.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionsTable;


