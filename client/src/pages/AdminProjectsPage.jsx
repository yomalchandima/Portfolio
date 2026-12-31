import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  createProjectApi,
  deleteProjectApi,
  fetchProjectsApi,
  patchProjectApi,
  updateProjectApi,
} from '../services/api';
import { usePortfolio } from '../hooks/usePortfolio';
import Button from '../components/common/Button';
import ConfirmDialog from '../components/admin/ConfirmDialog';

const IMAGE_PRESETS = [
  { label: 'Elseware Portal SVG', value: '/images/project-elseware.svg' },
  { label: 'Farmers Market SVG', value: '/images/project-farmers-market.svg' },
  { label: 'HomeSync IoT SVG', value: '/images/project-homesync.svg' },
  { label: 'MERN Posts SVG', value: '/images/project-mern-posts.svg' },
];

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: 'Personal Project',
  description: '',
  details: '',
  technologiesText: '',
  imageUrl: '/images/project-mern-posts.svg',
  githubUrl: '',
  liveUrl: '',
  order: 0,
  featured: true,
};

function toSlug(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function AdminProjectsPage() {
  const { refreshPortfolio } = usePortfolio();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchProjectsApi();
      setProjects(res?.data || []);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to load projects.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      order: projects.length + 1,
    });
    setFormOpen(true);
    setFeedback(null);
  };

  const openEditForm = (project) => {
    setEditingId(project.id || project._id);
    setForm({
      title: project.title || '',
      slug: project.slug || '',
      category: project.category || 'Personal Project',
      description: project.description || '',
      details: project.details || '',
      technologiesText: Array.isArray(project.technologies)
        ? project.technologies.join(', ')
        : '',
      imageUrl: project.imageUrl || project.image || '/images/project-mern-posts.svg',
      githubUrl: project.githubUrl || '',
      liveUrl: project.liveUrl || '',
      order: Number(project.order) || 0,
      featured: Boolean(project.featured),
    });
    setFormOpen(true);
    setFeedback(null);
  };

  const handleFieldChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      };
      if (name === 'title' && !editingId && (!prev.slug || prev.slug === toSlug(prev.title))) {
        next.slug = toSlug(value);
      }
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      title: form.title.trim(),
      slug: (form.slug.trim() || toSlug(form.title)).trim(),
      category: form.category.trim() || 'Personal Project',
      description: form.description.trim(),
      details: form.details.trim(),
      technologies: form.technologiesText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      imageUrl: form.imageUrl.trim() || '/images/project-mern-posts.svg',
      githubUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      order: Number(form.order) || 0,
      featured: Boolean(form.featured),
    };

    try {
      if (editingId) {
        await updateProjectApi(editingId, payload);
        setFeedback({ type: 'success', text: 'Project updated successfully.' });
      } else {
        await createProjectApi(payload);
        setFeedback({ type: 'success', text: 'Project created successfully.' });
      }
      setFormOpen(false);
      setEditingId(null);
      await Promise.all([loadProjects(), refreshPortfolio()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to save project.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFeatured = async (project) => {
    const id = project.id || project._id;
    try {
      await patchProjectApi(id, { featured: !project.featured });
      await Promise.all([loadProjects(), refreshPortfolio()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to update featured state.',
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProjectApi(deleteTarget.id || deleteTarget._id);
      setFeedback({
        type: 'success',
        text: `Deleted "${deleteTarget.title}".`,
      });
      setDeleteTarget(null);
      await Promise.all([loadProjects(), refreshPortfolio()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to delete project.',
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
            Portfolio Content
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">
            Projects<span className="text-accent">.</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-secondary">
            Create, edit, order, and manage showcased projects.
          </p>
        </div>

        <Button type="button" variant="primary" size="md" onClick={openCreateForm}>
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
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
            aria-label="Dismiss notification"
            className="text-secondary hover:text-primary"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Create / Edit Project Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-border bg-surface p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="font-heading text-lg font-bold text-primary">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg p-1 text-secondary hover:bg-surface-muted hover:text-primary"
              aria-label="Close project form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Title *
              </label>
              <input
                name="title"
                type="text"
                required
                value={form.title}
                onChange={handleFieldChange}
                placeholder="e.g. HomeSync"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Slug *
              </label>
              <input
                name="slug"
                type="text"
                required
                value={form.slug}
                onChange={handleFieldChange}
                placeholder="e.g. homesync"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 font-mono text-xs text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Category
              </label>
              <input
                name="category"
                type="text"
                value={form.category}
                onChange={handleFieldChange}
                placeholder="Personal Project / University Project"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Short Card Description * (max 600 chars)
            </label>
            <input
              name="description"
              type="text"
              required
              maxLength={600}
              value={form.description}
              onChange={handleFieldChange}
              placeholder="Concise summary displayed on the project card"
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Detailed Overview (shown in Project Details modal)
            </label>
            <textarea
              name="details"
              rows={3}
              value={form.details}
              onChange={handleFieldChange}
              placeholder="Extended description of architecture, responsibilities, and outcomes..."
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Technologies (comma-separated)
              </label>
              <input
                name="technologiesText"
                type="text"
                value={form.technologiesText}
                onChange={handleFieldChange}
                placeholder="React, Node.js, MongoDB, REST API"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Image Path or URL
              </label>
              <div className="flex gap-2">
                <input
                  name="imageUrl"
                  type="text"
                  value={form.imageUrl}
                  onChange={handleFieldChange}
                  placeholder="/images/project-mern-posts.svg"
                  className="flex-1 rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                />
                <select
                  aria-label="Choose built-in preview preset"
                  value={
                    IMAGE_PRESETS.some((p) => p.value === form.imageUrl)
                      ? form.imageUrl
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value) {
                      setForm((prev) => ({ ...prev, imageUrl: e.target.value }));
                    }
                  }}
                  className="rounded-lg border border-border bg-background px-2.5 py-2 text-xs text-secondary focus:border-accent focus:outline-none"
                >
                  <option value="">Presets...</option>
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.value} value={preset.value}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                GitHub Repository URL
              </label>
              <input
                name="githubUrl"
                type="url"
                value={form.githubUrl}
                onChange={handleFieldChange}
                placeholder="https://github.com/YomalPeiris/..."
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Live Demo URL
              </label>
              <input
                name="liveUrl"
                type="url"
                value={form.liveUrl}
                onChange={handleFieldChange}
                placeholder="https://..."
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Display Order
              </label>
              <input
                name="order"
                type="number"
                value={form.order}
                onChange={handleFieldChange}
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-primary cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleFieldChange}
                className="h-4 w-4 rounded border-border accent-[#2B843A]"
              />
              <span>Mark as Featured Project</span>
            </label>

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="subtle"
                size="sm"
                onClick={() => setFormOpen(false)}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Save Changes'
                    : 'Create Project'}
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Projects Table / List */}
      {loading ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
          Loading projects...
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
          No projects stored in database yet. Click &quot;Add Project&quot; to create your first entry.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id || project._id}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-secondary">
                        #{project.order}
                      </span>
                      <h3 className="font-heading text-base font-bold text-primary">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="rounded-full bg-accent-subtle px-2 py-0.5 text-[10px] font-semibold text-accent-strong">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-secondary">
                      {project.category} • <span className="font-mono">{project.slug}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(project)}
                      title={
                        project.featured
                          ? 'Unmark featured'
                          : 'Mark as featured'
                      }
                      aria-label="Toggle featured status"
                      className={`rounded-lg p-1.5 transition-colors ${
                        project.featured
                          ? 'text-accent hover:bg-surface-muted'
                          : 'text-secondary hover:bg-surface-muted hover:text-primary'
                      }`}
                    >
                      <Star
                        className="h-4 w-4"
                        fill={project.featured ? 'currentColor' : 'none'}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditForm(project)}
                      aria-label={`Edit ${project.title}`}
                      className="rounded-lg p-1.5 text-secondary hover:bg-surface-muted hover:text-primary"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(project)}
                      aria-label={`Delete ${project.title}`}
                      className="rounded-lg p-1.5 text-secondary hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-3 whitespace-pre-line text-justify text-xs leading-relaxed text-secondary">
                  {project.description}
                </p>

                {Array.isArray(project.technologies) &&
                  project.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-primary/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
              </div>

              <div className="mt-4 flex items-center gap-4 border-t border-border pt-3 text-xs text-secondary">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                ) : (
                  <span className="opacity-50">No repo URL</span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="opacity-50">No live URL</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Project"
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete "${deleteTarget.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Project"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
