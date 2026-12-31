import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  fetchAdminSessionApi,
  loginAdminApi,
  logoutAdminApi,
  setUnauthorizedListener,
} from '../services/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasCheckedSession, setHasCheckedSession] = useState(false);
  const checkInFlightRef = useRef(null);

  useEffect(() => {
    setUnauthorizedListener(() => {
      setUser(null);
      setHasCheckedSession(true);
    });
    return () => setUnauthorizedListener(null);
  }, []);

  const verifySession = useCallback(async ({ force = false } = {}) => {
    if (!force && checkInFlightRef.current) {
      return checkInFlightRef.current;
    }

    setIsLoading(true);
    const promise = fetchAdminSessionApi()
      .then((res) => {
        const admin = res?.data?.admin || null;
        setUser(admin);
        setHasCheckedSession(true);
        return admin;
      })
      .catch(() => {
        setUser(null);
        setHasCheckedSession(true);
        return null;
      })
      .finally(() => {
        setIsLoading(false);
        checkInFlightRef.current = null;
      });

    checkInFlightRef.current = promise;
    return promise;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const res = await loginAdminApi({ email, password });
    const admin = res?.data?.admin || null;
    setUser(admin);
    setHasCheckedSession(true);
    return admin;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAdminApi();
    } finally {
      setUser(null);
      setHasCheckedSession(true);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      hasCheckedSession,
      verifySession,
      login,
      logout,
    }),
    [user, isLoading, hasCheckedSession, verifySession, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
