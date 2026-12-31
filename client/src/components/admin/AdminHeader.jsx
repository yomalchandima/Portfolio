import { LogOut, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';
import Button from '../common/Button';
import { useAuth } from '../../hooks/useAuth';

export default function AdminHeader({ onOpenSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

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
        {user?.email && (
          <span className="hidden md:inline-block text-xs font-medium text-secondary">
            {user.email}
          </span>
        )}
        <ThemeToggle />
        <Button
          type="button"
          variant="subtle"
          size="sm"
          onClick={handleLogout}
          aria-label="Sign out of administrator dashboard"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </Button>
      </div>
    </header>
  );
}
