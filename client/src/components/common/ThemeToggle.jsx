import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1 transition-colors duration-150 hover:border-border-strong ${className}`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-150 ${
          !isDark
            ? 'bg-surface-muted text-primary'
            : 'text-secondary hover:text-primary'
        }`}
      >
        <Sun className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-150 ${
          isDark
            ? 'bg-surface-muted text-primary'
            : 'text-secondary hover:text-primary'
        }`}
      >
        <Moon className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
    </button>
  );
}
