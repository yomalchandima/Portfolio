import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { fetchProfileApi, updateProfileApi } from '../services/api';
import { usePortfolio } from '../hooks/usePortfolio';
import Button from '../components/common/Button';

export default function AdminProfilePage() {
  const { refreshPortfolio } = usePortfolio();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [form, setForm] = useState({
    logoText: 'YP',
    greeting: 'Hello, I’m',
    name: 'Yomal Peiris',
    title: 'Software Developer & CS Undergraduate.',
    availability: 'AVAILABLE FOR OPPORTUNITIES',
    location: 'Sri Lanka',
    intro: '',
    resumeUrl: '/resume.pdf',
    githubProfileUrl: 'https://github.com/YomalPeiris',
    aboutHeading: 'A little about me',
    biography: '',
    codeFileName: 'portfolio.js',
    codeRole: 'Software Developer',
    codeEducation: 'BSc in Computer Science (UCSC)',
    codeInterests: 'Web Development, Cloud, Systems',
    codeStatus: 'Building & Learning',
    quickFacts: [],
    highlights: [],
    timelineHeading: 'Experience & Learning',
    timeline: [],
    contactHeading: 'Let’s work together',
    contactDescription: '',
    contactChannels: [],
  });

  const loadProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchProfileApi();
      const data = res?.data;
      if (data) {
        setForm({
          logoText: data.logoText || 'YP',
          greeting: data.greeting || 'Hello, I’m',
          name: data.name || '',
          title: data.title || '',
          availability: data.availability ?? '',
          location: data.location || '',
          intro: data.intro || '',
          resumeUrl: data.resumeUrl || '/resume.pdf',
          githubProfileUrl: data.githubProfileUrl || '',
          aboutHeading: data.aboutHeading || 'A little about me',
          biography: data.biography || '',
          codeFileName: data.codeProfile?.fileName || 'portfolio.js',
          codeRole: data.codeProfile?.fields?.role || 'Software Developer',
          codeEducation:
            data.codeProfile?.fields?.education ||
            'BSc in Computer Science (UCSC)',
          codeInterests: Array.isArray(data.codeProfile?.fields?.interests)
            ? data.codeProfile.fields.interests.join(', ')
            : 'Web Development, Cloud, Systems',
          codeStatus: data.codeProfile?.fields?.status || 'Building & Learning',
          quickFacts: Array.isArray(data.quickFacts) ? data.quickFacts : [],
          highlights: Array.isArray(data.highlights) ? data.highlights : [],
          timelineHeading: data.timelineHeading || 'Experience & Learning',
          timeline: Array.isArray(data.timeline) ? data.timeline : [],
          contactHeading: data.contactHeading || 'Let’s work together',
          contactDescription: data.contactDescription || '',
          contactChannels: Array.isArray(data.contactChannels)
            ? data.contactChannels
            : [],
        });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to load profile data.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleField = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const updateListItem = (listKey, index, field, value) => {
    setForm((prev) => {
      const nextList = [...prev[listKey]];
      nextList[index] = { ...nextList[index], [field]: value };
      return { ...prev, [listKey]: nextList };
    });
  };

  const removeListItem = (listKey, index) => {
    setForm((prev) => ({
      ...prev,
      [listKey]: prev[listKey].filter((_, idx) => idx !== index),
    }));
  };

  const addTimelineEntry = () => {
    setForm((prev) => ({
      ...prev,
      timeline: [
        ...prev.timeline,
        {
          id: `exp-${Date.now()}`,
          title: '',
          badge: 'Experience',
          period: '2026',
          description: '',
          isHighlighted: false,
        },
      ],
    }));
  };

  const addChannelEntry = () => {
    setForm((prev) => ({
      ...prev,
      contactChannels: [
        ...prev.contactChannels,
        {
          id: `channel-${Date.now()}`,
          label: '',
          value: '',
          href: '',
          icon: 'link',
          external: true,
        },
      ],
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      logoText: form.logoText.trim() || 'YP',
      greeting: form.greeting.trim() || 'Hello, I’m',
      name: form.name.trim(),
      title: form.title.trim(),
      availability: form.availability.trim(),
      location: form.location.trim(),
      intro: form.intro.trim(),
      resumeUrl: form.resumeUrl.trim() || '/resume.pdf',
      githubProfileUrl: form.githubProfileUrl.trim(),
      aboutHeading: form.aboutHeading.trim() || 'A little about me',
      biography: form.biography.trim(),
      codeProfile: {
        fileName: form.codeFileName.trim() || 'portfolio.js',
        variableName: 'developer',
        fields: {
          name: form.name.trim(),
          role: form.codeRole.trim(),
          education: form.codeEducation.trim(),
          interests: form.codeInterests
            .split(',')
            .map((i) => i.trim())
            .filter(Boolean),
          status: form.codeStatus.trim(),
        },
      },
      quickFacts: form.quickFacts,
      highlights: form.highlights,
      timelineHeading: form.timelineHeading.trim() || 'Experience & Learning',
      timeline: form.timeline,
      contactHeading: form.contactHeading.trim() || 'Let’s work together',
      contactDescription: form.contactDescription.trim(),
      contactChannels: form.contactChannels,
    };

    try {
      await updateProfileApi(payload);
      await refreshPortfolio();
      setFeedback({
        type: 'success',
        text: 'Profile information saved and published to the portfolio.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Failed to update profile.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl rounded-xl border border-border bg-surface p-8 text-center text-sm text-secondary">
        Loading portfolio profile...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Personal Details
          </p>
          <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-primary">
            Portfolio Info<span className="text-accent">.</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-secondary">
            Changes saved here update the public portfolio immediately.
          </p>
        </div>

        <Button type="submit" variant="primary" size="md" disabled={saving}>
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving...' : 'Save Profile'}</span>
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

      {/* 1. Hero & Identity */}
      <section className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-primary">
          Hero &amp; Identity
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Full Name *
            </label>
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Greeting Line
            </label>
            <input
              name="greeting"
              type="text"
              value={form.greeting}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Logo Monogram
            </label>
            <input
              name="logoText"
              type="text"
              maxLength={12}
              value={form.logoText}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Professional Title *
            </label>
            <input
              name="title"
              type="text"
              required
              value={form.title}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Availability Badge Text
            </label>
            <input
              name="availability"
              type="text"
              value={form.availability}
              onChange={handleField}
              placeholder="AVAILABLE FOR OPPORTUNITIES"
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-primary">
            Short Hero Introduction
          </label>
          <textarea
            name="intro"
            rows={2}
            value={form.intro}
            onChange={handleField}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Location
            </label>
            <input
              name="location"
              type="text"
              value={form.location}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Resume Path / URL
            </label>
            <input
              name="resumeUrl"
              type="text"
              value={form.resumeUrl}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              GitHub Profile URL
            </label>
            <input
              name="githubProfileUrl"
              type="url"
              value={form.githubProfileUrl}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 2. Code Profile Card & Quick Facts */}
      <section className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-primary">
          Code Profile Card &amp; Quick Facts
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Role
            </label>
            <input
              name="codeRole"
              type="text"
              value={form.codeRole}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Education Summary
            </label>
            <input
              name="codeEducation"
              type="text"
              value={form.codeEducation}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Interests (comma-separated)
            </label>
            <input
              name="codeInterests"
              type="text"
              value={form.codeInterests}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Current Status
            </label>
            <input
              name="codeStatus"
              type="text"
              value={form.codeStatus}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="border-t border-border pt-4 space-y-3">
          <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Hero Quick Facts
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {form.quickFacts.map((fact, idx) => (
              <div
                key={fact.id || idx}
                className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-background p-3"
              >
                <input
                  type="text"
                  value={fact.label}
                  onChange={(e) =>
                    updateListItem('quickFacts', idx, 'label', e.target.value)
                  }
                  placeholder="Label (e.g. BASED IN)"
                  className="rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={fact.value}
                  onChange={(e) =>
                    updateListItem('quickFacts', idx, 'value', e.target.value)
                  }
                  placeholder="Value"
                  className="rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Biography & Highlights */}
      <section className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-primary">
          About Section &amp; Education Highlights
        </h3>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-primary">
            About Heading
          </label>
          <input
            name="aboutHeading"
            type="text"
            value={form.aboutHeading}
            onChange={handleField}
            className="w-full max-w-md rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-primary">
            Biography
          </label>
          <textarea
            name="biography"
            rows={4}
            value={form.biography}
            onChange={handleField}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
            Highlights (Education, Focus, Interests)
          </p>
          {form.highlights.map((item, idx) => (
            <div
              key={item.id || idx}
              className="grid grid-cols-1 gap-2 rounded-lg border border-border bg-background p-3 sm:grid-cols-3"
            >
              <input
                type="text"
                value={item.title}
                onChange={(e) =>
                  updateListItem('highlights', idx, 'title', e.target.value)
                }
                placeholder="Heading (e.g. Education)"
                className="rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />
              <input
                type="text"
                value={item.primary}
                onChange={(e) =>
                  updateListItem('highlights', idx, 'primary', e.target.value)
                }
                placeholder="Primary text"
                className="rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />
              <input
                type="text"
                value={item.secondary || ''}
                onChange={(e) =>
                  updateListItem('highlights', idx, 'secondary', e.target.value)
                }
                placeholder="Secondary text (optional)"
                className="rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Experience & Learning Timeline */}
      <section className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-base font-bold text-primary">
            Experience &amp; Learning Timeline
          </h3>
          <Button
            type="button"
            variant="subtle"
            size="sm"
            onClick={addTimelineEntry}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Entry</span>
          </Button>
        </div>

        <div className="space-y-3">
          {form.timeline.map((entry, idx) => (
            <div
              key={entry.id || idx}
              className="rounded-lg border border-border bg-background p-4 space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  value={entry.title}
                  onChange={(e) =>
                    updateListItem('timeline', idx, 'title', e.target.value)
                  }
                  placeholder="Title"
                  className="sm:col-span-2 rounded border border-border bg-surface px-3 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={entry.badge}
                  onChange={(e) =>
                    updateListItem('timeline', idx, 'badge', e.target.value)
                  }
                  placeholder="Badge (Industry / Academic)"
                  className="rounded border border-border bg-surface px-3 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={entry.period}
                  onChange={(e) =>
                    updateListItem('timeline', idx, 'period', e.target.value)
                  }
                  placeholder="Period (e.g. 2026)"
                  className="rounded border border-border bg-surface px-3 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
                />
              </div>

              <textarea
                rows={2}
                value={entry.description}
                onChange={(e) =>
                  updateListItem('timeline', idx, 'description', e.target.value)
                }
                placeholder="Summary of responsibilities or coursework..."
                className="w-full rounded border border-border bg-surface px-3 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />

              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-xs text-secondary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(entry.isHighlighted)}
                    onChange={(e) =>
                      updateListItem(
                        'timeline',
                        idx,
                        'isHighlighted',
                        e.target.checked
                      )
                    }
                    className="h-3.5 w-3.5 accent-[#2B843A]"
                  />
                  <span>Highlight active node</span>
                </label>

                <button
                  type="button"
                  onClick={() => removeListItem('timeline', idx)}
                  className="inline-flex items-center gap-1 text-xs text-red-600 dark:text-red-400 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Contact & Social Links */}
      <section className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-base font-bold text-primary">
            Contact Channels &amp; Social Profiles
          </h3>
          <Button
            type="button"
            variant="subtle"
            size="sm"
            onClick={addChannelEntry}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Channel</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Contact Heading
            </label>
            <input
              name="contactHeading"
              type="text"
              value={form.contactHeading}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-primary">
              Contact Intro Text
            </label>
            <input
              name="contactDescription"
              type="text"
              value={form.contactDescription}
              onChange={handleField}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          {form.contactChannels.map((ch, idx) => (
            <div
              key={ch.id || idx}
              className="grid grid-cols-1 gap-2 rounded-lg border border-border bg-background p-3 sm:grid-cols-12 sm:items-center"
            >
              <input
                type="text"
                value={ch.label}
                onChange={(e) =>
                  updateListItem('contactChannels', idx, 'label', e.target.value)
                }
                placeholder="Label (Email / GitHub)"
                className="sm:col-span-2 rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />
              <input
                type="text"
                value={ch.value}
                onChange={(e) =>
                  updateListItem('contactChannels', idx, 'value', e.target.value)
                }
                placeholder="Display text"
                className="sm:col-span-4 rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />
              <input
                type="text"
                value={ch.href}
                onChange={(e) =>
                  updateListItem('contactChannels', idx, 'href', e.target.value)
                }
                placeholder="mailto:... or https://..."
                className="sm:col-span-4 rounded border border-border bg-surface px-2.5 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              />
              <select
                value={ch.icon || 'link'}
                onChange={(e) =>
                  updateListItem('contactChannels', idx, 'icon', e.target.value)
                }
                className="sm:col-span-1 rounded border border-border bg-surface px-2 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
              >
                <option value="mail">mail</option>
                <option value="github">github</option>
                <option value="linkedin">linkedin</option>
                <option value="instagram">instagram</option>
                <option value="link">link</option>
              </select>
              <button
                type="button"
                onClick={() => removeListItem('contactChannels', idx)}
                aria-label="Remove channel"
                className="sm:col-span-1 flex justify-end text-secondary hover:text-red-600 dark:hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="md" disabled={saving}>
          <Save className="h-4 w-4" />
          <span>{saving ? 'Saving...' : 'Save Profile'}</span>
        </Button>
      </div>
    </form>
  );
}
