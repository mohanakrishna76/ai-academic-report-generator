import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { User, AuthState } from '~/types';
import { MOCK_USERS, CREDENTIALS } from '~/data/mock-users';

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  removeUser: (id: string) => void;
  users: User[];
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      const found = users.find((u) => u.email === email);
      const validPw = CREDENTIALS[email];
      if (found && validPw === password) {
        setUser(found);
        return true;
      }
      return false;
    },
    [users]
  );

  const logout = useCallback(() => setUser(null), []);

  const addUser = useCallback((data: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...data,
      id: `u${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
  }, []);

  const removeUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        addUser,
        removeUser,
        users,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
