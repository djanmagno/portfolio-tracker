import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome to Portfolio Tracker</h1>
        <p className="text-muted-foreground">Authentication coming in Stage 1.</p>
        <Link href="/dashboard" className="inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
