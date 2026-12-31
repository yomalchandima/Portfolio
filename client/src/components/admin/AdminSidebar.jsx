import { NavLink, Link } from 'react-router-dom';
import {
  ArrowLeft,
  FolderKanban,
  LayoutDashboard,
  MessageSquare,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../hooks/usePortfolio';

export const ADMIN_NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    to: '/admin',
    end: true,
    icon: LayoutDashboard,
  },
  {
    id: 'projects',
    label: 'Projects',
    to: '/admin/projects',
    end: false,
    icon: FolderKanban,
  },
  {
    id: 'profile',
    label: 'Portfolio Info',
    to: '/admin/profile',
    end: false,
    icon: UserCheck,
  },
  {
    id: 'skills',
    label: 'Skills',
    to: '/admin/skills',
    end: false,
    icon: Wrench,
  },
  {
    id: 'messages',
    label: 'Messages',
    to: '/admin/messages',
    end: false,
    icon: MessageSquare,
  },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const { profile } = usePortfolio();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Admin sidebar navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <div className="flex items-center gap-2.5">
            <span className="font-heading text-xl font-bold tracking-tight text-primary">
              {profile.logoText}
              <span className="text-accent">.</span>
            </span>
            <span className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-secondary">
              Admin
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-secondary hover:bg-surface-muted hover:text-primary lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-subtle text-accent-strong'
                      : 'text-secondary hover:bg-surface-muted hover:text-primary'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-border p-4">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-medium text-secondary transition-colors hover:bg-surface-muted hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Portfolio</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
