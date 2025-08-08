import { TransactionForm } from "./components/TransactionForm";
import { TransactionsTable } from "./components/TransactionsTable";

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Add Transaction</h2>
        <TransactionForm />
      </div>
      <div className="rounded-lg border p-4">
        <h2 className="mb-3 text-sm font-medium text-muted-foreground">Transactions</h2>
        <TransactionsTable />
      </div>
    </div>
  );
}


