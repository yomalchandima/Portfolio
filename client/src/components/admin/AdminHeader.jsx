import { Menu, ShieldAlert } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import { useAuth } from '../../hooks/useAuth';

export default function AdminHeader({ onOpenSidebar }) {
  const { isDevLayoutPreview } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-5 sm:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open admin navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-primary hover:bg-surface-muted lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div>
          <h1 className="font-heading text-base font-bold text-primary">
            Portfolio Administration
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {isDevLayoutPreview && (
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Dev UI Preview Mode</span>
          </span>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}
