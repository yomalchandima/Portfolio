import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

/**
 * Guards private /admin routes by verifying the server-side HTTP-only session cookie.
 */
export default function ProtectedRoute() {
  const { isAuthenticated, isLoading, hasCheckedSession, verifySession } =
    useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!hasCheckedSession) {
      verifySession();
    }
  }, [hasCheckedSession, verifySession]);

  if (!hasCheckedSession || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-secondary text-sm">
        Verifying administrator session...
      </div>
    );
  }

  if (!isAuthenticated) {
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
