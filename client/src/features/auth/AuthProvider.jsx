import { useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../../api/auth.js';
import { AuthContext } from './AuthContext.js';

const ME_KEY = ['auth', 'me'];

export default function AuthProvider({ children }) {
  const queryClient = useQueryClient();

  // A 401 here just means "not logged in", so it resolves to null instead of an error.
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ME_KEY,
    queryFn: async () => {
      try {
        return await authApi.me();
      } catch (err) {
        if (err?.response?.status === 401) return null;
        throw err;
      }
    },
    retry: false,
    staleTime: Infinity,
  });

  const setUser = (user) => queryClient.setQueryData(ME_KEY, user);

  const logout = async () => {
    await authApi.logout().catch(() => {}); // already-expired sessions are fine
    queryClient.clear(); // never keep a previous user's data in the cache
    queryClient.setQueryData(ME_KEY, null);
  };

  const value = { user: data ?? null, isLoading: isPending, isError, refetch, setUser, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
