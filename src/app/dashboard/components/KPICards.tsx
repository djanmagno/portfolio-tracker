export function KPICards() {
  const items = [
    { label: "Current Value", value: "€ 100,000" },
    { label: "P/L", value: "+€ 1,250" },
    { label: "P/L %", value: "+1.25%" },
    { label: "Cumulative Return", value: "+18.4%" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">{item.label}</div>
          <div className="mt-2 text-xl font-semibold">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

export default KPICards;


