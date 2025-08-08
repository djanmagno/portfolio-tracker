/app
  /dashboard
    page.tsx
    components/
      KPICards.tsx
      EquityCurve.tsx
      AllocationDonut.tsx
      BenchmarksToggle.tsx
  /transactions
    page.tsx
    components/
      TransactionForm.tsx
      TransactionsTable.tsx
  /assets
    page.tsx
    components/
      AssetForm.tsx
      AssetsTable.tsx
  /settings
    page.tsx
  /api
    /price
      crypto/route.ts
      equity/route.ts
    /fx/route.ts
  layout.tsx
  page.tsx  (redirect to /dashboard if signed in)
  
/components
  Navbar.tsx
  Sidebar.tsx
  Loading.tsx
  EmptyState.tsx

/lib
  db.ts          (Firestore/Supabase client)
  auth.ts        (NextAuth or Firebase Auth)
  portfolio.ts   (position & metrics calc)
  prices.ts      (fetchers + caching)
  fx.ts          (conversion helpers)
  benchmarks.ts  (fetch/build series)
  export.ts      (CSV/PDF helpers)
  types.ts

/docs
  PRD.md
  ImplementationPlan.md
  UIUX.md
  ProjectStructure.md
  WorkflowRule.md
  BugTracking.md

/.env.local (keys)
