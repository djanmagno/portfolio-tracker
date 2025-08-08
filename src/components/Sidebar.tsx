import Link from "next/link";
import { LayoutDashboard, Repeat, Boxes, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar({ className }: { className?: string }) {
  return (
    <aside className={cn("h-[calc(100vh-56px)] overflow-y-auto", className)}>
      <nav className="p-3">
        <ul className="flex flex-col gap-1">
          <li>
            <Link href="/dashboard" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent">
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link href="/transactions" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent">
              <Repeat className="h-4 w-4" />
              <span>Transactions</span>
            </Link>
          </li>
          <li>
            <Link href="/assets" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent">
              <Boxes className="h-4 w-4" />
              <span>Assets</span>
            </Link>
          </li>
          <li>
            <Link href="/settings" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;


