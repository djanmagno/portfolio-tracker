"use client";

import Link from "next/link";
import { Menu, Bell } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className={cn("sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur", className)}>
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-4 md:px-6 lg:px-8">
        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border px-2 py-2 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/dashboard" className="font-semibold">
          Portfolio Tracker
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <button aria-label="Notifications" className="inline-flex items-center justify-center rounded-md border p-2 hover:bg-accent">
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </div>
      {/* simple slide-over placeholder for mobile menu; no logic beyond toggle */}
      {open ? (
        <div className="md:hidden border-b">
          <nav className="mx-auto max-w-7xl px-4 py-2 md:px-6 lg:px-8">
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/dashboard" className="block rounded-md px-2 py-1 hover:bg-accent" onClick={() => setOpen(false)}>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/transactions" className="block rounded-md px-2 py-1 hover:bg-accent" onClick={() => setOpen(false)}>
                  Transactions
                </Link>
              </li>
              <li>
                <Link href="/assets" className="block rounded-md px-2 py-1 hover:bg-accent" onClick={() => setOpen(false)}>
                  Assets
                </Link>
              </li>
              <li>
                <Link href="/settings" className="block rounded-md px-2 py-1 hover:bg-accent" onClick={() => setOpen(false)}>
                  Settings
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;


