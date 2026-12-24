import { useCallback, useEffect, useMemo, useState } from 'react';
import { staffApi } from './api';
import { StaffAuthContext } from './staffAuthContext';

export const StaffAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const data = await staffApi.me();
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    staffApi
      .me()
      .then((data) => {
        if (!cancelled) setUser(data.user);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      setUser,
      refresh,
      logout: async () => {
        await staffApi.logout();
        setUser(null);
      },
    }),
    [user, ready, refresh],
  );

  return <StaffAuthContext.Provider value={value}>{children}</StaffAuthContext.Provider>;
};
