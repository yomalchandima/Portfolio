import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center text-primary">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight">
        Route does not exist<span className="text-accent">.</span>
      </h1>
      <p className="mt-3 max-w-md text-sm text-secondary">
        The page you requested could not be found. Return to the main portfolio to explore projects, skills, and contact details.
      </p>
      <div className="mt-7">
        <Button as={Link} to="/" variant="primary" size="md">
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </Button>
      </div>
    </div>
  );
}
