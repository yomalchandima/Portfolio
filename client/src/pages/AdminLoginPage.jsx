import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { usePortfolio } from '../hooks/usePortfolio';
import ThemeToggle from '../components/common/ThemeToggle';
import Button from '../components/common/Button';

export default function AdminLoginPage() {
  const {
    isAuthenticated,
    hasCheckedSession,
    isLoading: authChecking,
    verifySession,
    login,
  } = useAuth();
  const { profile } = usePortfolio();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!hasCheckedSession) {
      verifySession();
    }
  }, [hasCheckedSession, verifySession]);

  const redirectTarget =
    typeof location.state?.from === 'string' &&
    location.state.from.startsWith('/admin') &&
    location.state.from !== '/admin/login'
      ? location.state.from
      : '/admin';

  if (hasCheckedSession && isAuthenticated) {
    return <Navigate to={redirectTarget} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Please enter both your administrator email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: trimmedEmail, password });
      navigate(redirectTarget, { replace: true });
    } catch (error) {
      setErrorMessage(
        error.message || 'Unable to sign in. Please verify your credentials.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-primary">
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

      <main className="flex flex-1 items-center justify-center p-5">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="font-heading text-2xl font-bold tracking-tight text-primary">
              {profile.logoText}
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

          {errorMessage && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-400/50 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-700 dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting || authChecking}
                autoComplete="username"
                placeholder="admin@example.com"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 focus:border-accent focus:outline-none disabled:opacity-60"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting || authChecking}
                autoComplete="current-password"
                placeholder="••••••••••••"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={submitting || authChecking}
              className="w-full disabled:opacity-60"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
