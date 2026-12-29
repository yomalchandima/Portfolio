import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

/**
 * Guards private /admin routes.
 * Redirects unauthenticated requests to /admin/login without exposing dashboard views.
 */
export default function ProtectedRoute() {
  const { isAuthenticated, isLoading, isDevLayoutPreview } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-secondary text-sm">
        Verifying session...
      </div>
    );
  }

  if (!isAuthenticated && !isDevLayoutPreview) {
    return (
      <Navigate
        to="/admin/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return <Outlet />;
}
