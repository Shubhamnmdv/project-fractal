import type { CurrentUser } from "@/types/quotes";
import { ThemeToggle } from "./ThemeToggle";
import { ViewTabs } from "./ViewTabs";

export function AppHeader({ user }: { user: CurrentUser }) {
  return (
    <header className="border-t-4 border-series-blue bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-hairline px-6 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded bg-series-blue text-sm font-semibold text-white">
              L
            </span>
            <span className="text-sm font-semibold text-primary">
              AI CPQ <span className="font-normal text-secondary">Quote Application</span>
            </span>
          </div>
          <ViewTabs />
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <span
            title={user.name}
            className="flex size-8 items-center justify-center rounded-full bg-status-info-bg text-xs font-semibold text-status-info"
          >
            {user.initials}
          </span>
          <button
            type="button"
            className="rounded-md border border-hairline px-3 py-1.5 text-sm font-medium text-secondary hover:bg-card-hover"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
