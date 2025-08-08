import { AssetForm } from "./components/AssetForm";
import { AssetsTable } from "./components/AssetsTable";

export default function AssetsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Add / Edit Asset</h2>
        <AssetForm />
      </div>
      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Assets</h2>
        <AssetsTable />
      </div>
    </div>
  );
}


