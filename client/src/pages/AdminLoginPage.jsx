import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import ThemeToggle from '../components/common/ThemeToggle';
import Button from '../components/common/Button';

export default function AdminLoginPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-primary">
      {/* Top Minimal Header */}
      <header className="border-b border-border">
        <div className="container-page flex h-16 items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      {/* Centered Login Card Placeholder */}
      <main className="flex flex-1 items-center justify-center p-5">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-heading text-2xl font-bold tracking-tight text-primary">
              {profileData.logoText}
              <span className="text-accent">.</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-secondary">
              <Lock className="h-3 w-3 text-accent" />
              <span>Private Access</span>
            </span>
          </div>

          <h1 className="mt-5 font-heading text-2xl font-bold text-primary">
            Admin Sign In<span className="text-accent">.</span>
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-secondary leading-relaxed">
            Restricted management portal for portfolio content, projects, skills, and incoming messages.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold text-primary"
              >
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                placeholder="admin@example.com"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-primary"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 focus:border-accent focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="md" className="w-full">
              Sign In
            </Button>
          </form>

          {submitted && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-border bg-background p-3.5 text-xs leading-relaxed text-secondary"
            >
              <strong className="font-semibold text-primary">
                Authentication Not Enabled Yet:
              </strong>{' '}
              This route is currently protected in foundation mode. Server-verified authentication and administrative CRUD endpoints will be activated in the next development phase.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
