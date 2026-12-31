import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  createSkillApi,
  deleteSkillApi,
  fetchSkillsApi,
  patchSkillApi,
  updateSkillApi,
} from '../services/api';
import { usePortfolio } from '../hooks/usePortfolio';
import Button from '../components/common/Button';
import TechIcon from '../components/common/TechIcon';
import ConfirmDialog from '../components/admin/ConfirmDialog';

const CATEGORY_OPTIONS = [
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'tools', label: 'Tools & Platforms' },
];

const BUILTIN_ICONS = [
  'javascript',
  'php',
  'java',
  'python',
  'c',
  'kotlin',
  'react',
  'html5',
  'css3',
  'tailwind',
  'nodejs',
  'express',
  'nestjs',
  'mongodb',
  'mysql',
  'firebase',
  'git',
  'github',
  'vscode',
  'docker',
  'aws',
];

const EMPTY_FORM = {
  name: '',
  category: 'languages',
  iconId: 'javascript',
  proficiency: '',
  order: 1,
  visible: true,
};

export default function AdminSkillsPage() {
  const { refreshPortfolio } = usePortfolio();
  const [skills, setSkills] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadSkills = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchSkillsApi({ includeHidden: true });
      setSkills(res?.data || []);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to load skills.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const openCreateForm = () => {
    const defaultCategory =
      activeCategory === 'all' ? 'languages' : activeCategory;
    const categoryCount = skills.filter(
      (s) => s.category === defaultCategory
    ).length;

    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: defaultCategory,
      order: categoryCount + 1,
    });
    setFormOpen(true);
    setFeedback(null);
  };

  const openEditForm = (skill) => {
    setEditingId(skill.id || skill._id);
    setForm({
      name: skill.name || '',
      category: skill.category || 'languages',
      iconId: skill.iconId || 'javascript',
      proficiency: skill.proficiency || '',
      order: Number(skill.order) || 0,
      visible: skill.visible !== false,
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
      if (name === 'name' && !editingId) {
        const normalized = value
          .toLowerCase()
          .replace(/\.js$/i, 'js')
          .replace(/[^a-z0-9]+/g, '');
        if (BUILTIN_ICONS.includes(normalized)) {
          next.iconId = normalized;
        } else if (normalized) {
          next.iconId = normalized.slice(0, 20);
        }
      }
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      name: form.name.trim(),
      category: form.category,
      iconId:
        form.iconId.trim().toLowerCase() ||
        form.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '') ||
        'code',
      proficiency: form.proficiency.trim(),
      order: Number(form.order) || 0,
      visible: Boolean(form.visible),
    };

    try {
      if (editingId) {
        await updateSkillApi(editingId, payload);
        setFeedback({ type: 'success', text: 'Skill updated successfully.' });
      } else {
        await createSkillApi(payload);
        setFeedback({ type: 'success', text: 'Skill added successfully.' });
      }
      setFormOpen(false);
      setEditingId(null);
      await Promise.all([loadSkills(), refreshPortfolio()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to save skill.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisible = async (skill) => {
    try {
      await patchSkillApi(skill.id || skill._id, { visible: !skill.visible });
      await Promise.all([loadSkills(), refreshPortfolio()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to update skill visibility.',
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteSkillApi(deleteTarget.id || deleteTarget._id);
      setFeedback({
        type: 'success',
        text: `Removed "${deleteTarget.name}".`,
      });
      setDeleteTarget(null);
      await Promise.all([loadSkills(), refreshPortfolio()]);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to delete skill.',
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
            Tech Stack
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">
            Skills<span className="text-accent">.</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-secondary">
            Manage technologies, categories, icons, and display ordering.
          </p>
        </div>

        <Button type="button" variant="primary" size="md" onClick={openCreateForm}>
          <Plus className="h-4 w-4" />
          <span>Add Skill</span>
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

      {/* Create / Edit Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-border bg-surface p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="font-heading text-lg font-bold text-primary">
              {editingId ? 'Edit Skill' : 'Add Skill'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg p-1 text-secondary hover:bg-surface-muted hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Skill Name *
              </label>
              <input
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleFieldChange}
                placeholder="e.g. TypeScript"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleFieldChange}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Icon ID
              </label>
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                  <TechIcon id={form.iconId || 'code'} className="h-5 w-5" />
                </span>
                <input
                  name="iconId"
                  list="builtin-skill-icons"
                  type="text"
                  value={form.iconId}
                  onChange={handleFieldChange}
                  placeholder="react"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-xs text-primary focus:border-accent focus:outline-none"
                />
                <datalist id="builtin-skill-icons">
                  {BUILTIN_ICONS.map((icon) => (
                    <option key={icon} value={icon} />
                  ))}
                </datalist>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-primary">
                Proficiency (optional)
              </label>
              <input
                name="proficiency"
                type="text"
                value={form.proficiency}
                onChange={handleFieldChange}
                placeholder="e.g. Experienced"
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
                name="visible"
                checked={form.visible}
                onChange={handleFieldChange}
                className="h-4 w-4 rounded border-border accent-[#2B843A]"
              />
              <span>Visible on Public Portfolio</span>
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
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Save Skill' : 'Create Skill'}
              </Button>
            </div>
          </div>
        </form>
      )}

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
            activeCategory === 'all'
              ? 'border-primary bg-primary text-background'
              : 'border-border bg-surface text-secondary hover:text-primary'
          }`}
        >
          All ({skills.length})
        </button>
        {CATEGORY_OPTIONS.map((cat) => {
          const count = skills.filter((s) => s.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'border-primary bg-primary text-background'
                  : 'border-border bg-surface text-secondary hover:text-primary'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      {loading ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
          Loading skills...
        </div>
      ) : filteredSkills.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
          No skills found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            const categoryLabel =
              CATEGORY_OPTIONS.find((c) => c.id === skill.category)?.label ||
              skill.category;

            return (
              <div
                key={skill.id || skill._id}
                className={`flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 ${
                  skill.visible === false ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background p-1.5">
                    <TechIcon id={skill.iconId} className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-heading text-sm font-bold text-primary">
                        {skill.name}
                      </span>
                      <span className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-secondary">
                        #{skill.order}
                      </span>
                    </div>
                    <p className="truncate text-xs text-secondary">
                      {categoryLabel}
                      {skill.proficiency ? ` • ${skill.proficiency}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleVisible(skill)}
                    title={skill.visible === false ? 'Show skill' : 'Hide skill'}
                    aria-label="Toggle skill visibility"
                    className="rounded-lg p-1.5 text-secondary hover:bg-surface-muted hover:text-primary"
                  >
                    {skill.visible === false ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditForm(skill)}
                    aria-label={`Edit ${skill.name}`}
                    className="rounded-lg p-1.5 text-secondary hover:bg-surface-muted hover:text-primary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(skill)}
                    aria-label={`Delete ${skill.name}`}
                    className="rounded-lg p-1.5 text-secondary hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Skill"
        message={
          deleteTarget
            ? `Remove "${deleteTarget.name}" from your portfolio skills?`
            : ''
        }
        confirmLabel="Delete Skill"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
