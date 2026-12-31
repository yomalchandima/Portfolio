import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MailOpen,
  RefreshCw,
  Reply,
  Trash2,
  X,
} from 'lucide-react';
import {
  deleteContactMessageApi,
  fetchContactMessagesApi,
  updateContactMessageStatusApi,
} from '../services/api';
import Button from '../components/common/Button';
import ConfirmDialog from '../components/admin/ConfirmDialog';

const FILTER_TABS = [
  { id: '', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'read', label: 'Read' },
];

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchContactMessagesApi(statusFilter);
      const list = res?.data || [];
      setMessages(list);
      setUnreadCount(res?.unreadCount ?? 0);
      setSelectedId((current) => {
        if (current && list.some((m) => (m.id || m._id) === current)) {
          return current;
        }
        return list[0] ? list[0].id || list[0]._id : null;
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to load contact messages.',
      });
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const selectedMessage =
    messages.find((m) => (m.id || m._id) === selectedId) || null;

  const handleSelectMessage = async (msg) => {
    const id = msg.id || msg._id;
    setSelectedId(id);

    if (msg.status === 'unread') {
      try {
        await updateContactMessageStatusApi(id, { isRead: true });
        setMessages((prev) =>
          prev.map((item) =>
            (item.id || item._id) === id
              ? { ...item, status: 'read', isRead: true }
              : item
          )
        );
        setUnreadCount((count) => Math.max(0, count - 1));
      } catch {
        // Ignore silent auto-mark-read error
      }
    }
  };

  const handleToggleRead = async (msg) => {
    const id = msg.id || msg._id;
    const nextIsRead = msg.status !== 'read';

    try {
      await updateContactMessageStatusApi(id, { isRead: nextIsRead });
      await loadMessages();
      setFeedback({
        type: 'success',
        text: `Marked message as ${nextIsRead ? 'read' : 'unread'}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to update message status.',
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteContactMessageApi(deleteTarget.id || deleteTarget._id);
      setFeedback({
        type: 'success',
        text: 'Message deleted.',
      });
      setDeleteTarget(null);
      await loadMessages();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to delete message.',
      });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Inquiries
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">
            Messages<span className="text-accent">.</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-secondary">
            {unreadCount} unread {unreadCount === 1 ? 'inquiry' : 'inquiries'}
          </p>
        </div>

        <Button
          type="button"
          variant="subtle"
          size="sm"
          onClick={loadMessages}
          disabled={loading}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </Button>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-xs ${
            feedback.type === 'error'
              ? 'border-red-400/50 bg-red-500/10 text-red-700 dark:text-red-300'
              : 'border-accent/40 bg-accent-subtle text-primary'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {feedback.type === 'error' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            )}
            <span>{feedback.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss"
            className="text-secondary hover:text-primary"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.id || 'all'}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === tab.id
                ? 'border-primary bg-primary text-background'
                : 'border-border bg-surface text-secondary hover:text-primary'
            }`}
          >
            {tab.label}
            {tab.id === 'unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
          </button>
        ))}
      </div>

      {/* Master-Detail Inbox */}
      {loading ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
          Loading messages...
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-10 text-center text-sm text-secondary">
          No messages match the current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Message List */}
          <div className="lg:col-span-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {messages.map((msg) => {
              const id = msg.id || msg._id;
              const isSelected = id === selectedId;
              const isUnread = msg.status === 'unread';

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectMessage(msg)}
                  className={`flex w-full flex-col gap-1 p-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-surface-muted'
                      : 'hover:bg-surface-muted/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {isUnread && (
                        <span
                          className="h-2 w-2 shrink-0 rounded-full bg-accent"
                          aria-label="Unread"
                        />
                      )}
                      <span
                        className={`truncate text-sm ${
                          isUnread
                            ? 'font-bold text-primary'
                            : 'font-medium text-primary/90'
                        }`}
                      >
                        {msg.name}
                      </span>
                    </div>
                    <span className="shrink-0 text-[11px] text-secondary">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="truncate text-xs font-medium text-primary/80">
                    {msg.subject || '(No subject)'}
                  </p>
                  <p className="line-clamp-1 text-xs text-secondary">
                    {msg.message}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Message Detail View */}
          <div className="lg:col-span-7">
            {selectedMessage ? (
              <div className="rounded-xl border border-border bg-surface p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          selectedMessage.status === 'unread'
                            ? 'bg-accent-subtle text-accent-strong'
                            : 'border border-border bg-background text-secondary'
                        }`}
                      >
                        {selectedMessage.status === 'unread' ? 'Unread' : 'Read'}
                      </span>
                      <span className="text-xs text-secondary">
                        {new Date(selectedMessage.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <h3 className="mt-2 font-heading text-lg font-bold text-primary">
                      {selectedMessage.subject || '(No subject)'}
                    </h3>
                    <p className="mt-1 text-xs text-secondary">
                      From{' '}
                      <strong className="font-semibold text-primary">
                        {selectedMessage.name}
                      </strong>{' '}
                      &lt;{selectedMessage.email}&gt;
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="subtle"
                      size="sm"
                      onClick={() => handleToggleRead(selectedMessage)}
                    >
                      {selectedMessage.status === 'read' ? (
                        <>
                          <Mail className="h-3.5 w-3.5" />
                          <span>Mark Unread</span>
                        </>
                      ) : (
                        <>
                          <MailOpen className="h-3.5 w-3.5" />
                          <span>Mark Read</span>
                        </>
                      )}
                    </Button>

                    <Button
                      as="a"
                      href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                        selectedMessage.subject
                          ? `Re: ${selectedMessage.subject}`
                          : 'Regarding your portfolio inquiry'
                      )}`}
                      variant="primary"
                      size="sm"
                    >
                      <Reply className="h-3.5 w-3.5" />
                      <span>Reply</span>
                    </Button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(selectedMessage)}
                      aria-label="Delete message"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-secondary hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="whitespace-pre-wrap rounded-lg border border-border bg-background p-4 text-sm leading-relaxed text-primary">
                  {selectedMessage.message}
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
                Select a message on the left to read its contents.
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Contact Message"
        message={
          deleteTarget
            ? `Permanently delete the message from "${deleteTarget.name}"?`
            : ''
        }
        confirmLabel="Delete Message"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
