import { createContext, useMemo } from 'react';

export const AuthContext = createContext(null);

/**
 * Foundational Authentication Context (Phase 1).
 *
 * Security Note:
 * Actual server-verified authentication (HTTP-only session cookies / JWT)
 * will be wired in Phase 2. No client-side hardcoded credentials or
 * unverified localStorage tokens are permitted.
 */
export function AuthProvider({ children }) {
  const isDevLayoutPreview =
    import.meta.env.DEV &&
    import.meta.env.VITE_ENABLE_ADMIN_PREVIEW === 'true';

  const value = useMemo(
    () => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      isDevLayoutPreview,
    }),
    [isDevLayoutPreview]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
