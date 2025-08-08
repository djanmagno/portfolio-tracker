const rows = [
  { class: "Equity", symbol: "AAPL", name: "Apple Inc.", currency: "USD" },
  { class: "Crypto", symbol: "BTC", name: "Bitcoin", currency: "USD" },
];

export function AssetsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-muted-foreground">
            <th className="px-2 py-2 text-left font-medium">Class</th>
            <th className="px-2 py-2 text-left font-medium">Symbol</th>
            <th className="px-2 py-2 text-left font-medium">Name</th>
            <th className="px-2 py-2 text-left font-medium">Currency</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b last:border-0">
              <td className="px-2 py-2">{r.class}</td>
              <td className="px-2 py-2">{r.symbol}</td>
              <td className="px-2 py-2">{r.name}</td>
              <td className="px-2 py-2">{r.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AssetsTable;


