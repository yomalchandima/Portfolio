import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  FolderKanban,
  MessageSquare,
  RefreshCw,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { fetchAdminOverviewApi } from '../services/api';
import AdminModuleCard from '../components/admin/AdminModuleCard';
import Button from '../components/common/Button';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchAdminOverviewApi();
      setStats(res?.data || null);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Dashboard
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">
            Overview<span className="text-accent">.</span>
          </h2>
          <p className="mt-1.5 text-sm text-secondary">
            Manage projects, technical skills, profile details, and incoming inquiries.
          </p>
        </div>

        <Button
          type="button"
          variant="subtle"
          size="sm"
          onClick={loadStats}
          disabled={loading}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </Button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-400/50 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Quick KPI Strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-secondary">Projects</p>
          <p className="mt-2 font-heading text-2xl font-bold text-primary">
            {loading ? '—' : stats?.projects?.total ?? 0}
          </p>
          <p className="mt-1 text-xs text-secondary">
            {loading ? '' : `${stats?.projects?.featured ?? 0} featured`}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-secondary">Skills</p>
          <p className="mt-2 font-heading text-2xl font-bold text-primary">
            {loading ? '—' : stats?.skills?.total ?? 0}
          </p>
          <p className="mt-1 text-xs text-secondary">
            {loading ? '' : `${stats?.skills?.visible ?? 0} visible`}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-secondary">Unread Messages</p>
          <p className="mt-2 font-heading text-2xl font-bold text-primary">
            {loading ? '—' : stats?.messages?.unread ?? 0}
          </p>
          <p className="mt-1 text-xs text-secondary">
            {loading ? '' : `${stats?.messages?.total ?? 0} total received`}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5">
          <p className="text-xs font-medium text-secondary">Profile Status</p>
          <p className="mt-2 truncate font-heading text-base font-bold text-primary">
            {loading ? '—' : stats?.profile?.name || 'Yomal Peiris'}
          </p>
          <p className="mt-1 truncate text-xs text-accent">
            {loading
              ? ''
              : stats?.profile?.initialized
                ? 'Synced in MongoDB'
                : 'Using baseline defaults'}
          </p>
        </div>
      </div>

      {/* Management Modules */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <AdminModuleCard
          to="/admin/projects"
          icon={FolderKanban}
          title="Manage Projects"
          metricLabel={
            stats ? `${stats.projects.total} Projects` : undefined
          }
          description="Add, edit, reorder, toggle featured status, and remove portfolio projects and live/repository links."
        />
        <AdminModuleCard
          to="/admin/profile"
          icon={UserCheck}
          title="Portfolio Information"
          metricLabel={stats?.profile?.initialized ? 'Active' : 'Ready'}
          description="Edit your hero headline, availability badge, biography, quick facts, experience timeline, and social channels."
        />
        <AdminModuleCard
          to="/admin/skills"
          icon={Wrench}
          title="Manage Skills"
          metricLabel={stats ? `${stats.skills.total} Skills` : undefined}
          description="Organize programming languages, frameworks, databases, and developer tools across categories."
        />
        <AdminModuleCard
          to="/admin/messages"
          icon={MessageSquare}
          title="Contact Messages"
          metricLabel={
            stats
              ? `${stats.messages.unread} Unread`
              : undefined
          }
          description="Inspect inquiries submitted through the public contact form, update read status, or remove old entries."
        />
      </div>

      {/* Recent Inquiries Preview */}
      <div className="rounded-xl border border-border bg-surface p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-base font-bold text-primary">
            Recent Contact Messages
          </h3>
          <Link
            to="/admin/messages"
            className="inline-flex items-center gap-1 text-xs font-medium text-secondary hover:text-primary transition-colors"
          >
            <span>Open Inbox</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <p className="mt-4 text-xs text-secondary">Loading recent messages...</p>
        ) : !stats?.recentMessages || stats.recentMessages.length === 0 ? (
          <p className="mt-4 text-xs text-secondary">
            No contact messages received yet.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {stats.recentMessages.map((msg) => (
              <li
                key={msg.id || msg._id}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {msg.status === 'unread' && (
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    )}
                    <span className="text-xs sm:text-sm font-semibold text-primary">
                      {msg.name}
                    </span>
                    <span className="text-xs text-secondary">({msg.email})</span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-secondary">
                    {msg.subject || 'No subject'}
                  </p>
                </div>
                <span className="text-[11px] text-secondary shrink-0">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
