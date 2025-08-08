import { KPICards } from "./components/KPICards";
import { EquityCurve } from "./components/EquityCurve";
import { AllocationDonut } from "./components/AllocationDonut";
import { BenchmarksToggle } from "./components/BenchmarksToggle";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <KPICards />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium text-muted-foreground">Equity Curve</h2>
            <BenchmarksToggle />
          </div>
          <EquityCurve />
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Allocation</h2>
          <AllocationDonut />
        </div>
      </div>
    </div>
  );
}


