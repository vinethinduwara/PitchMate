import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser, getProfile } from '../api/authApi';

const AuthContext = createContext(null);

const TOKEN_KEY = 'pitchmate_token';
const USER_KEY = 'pitchmate_user';

/**
 * AuthProvider — manages authentication state across the app.
 * Persists JWT and user data in localStorage for session continuity.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(true);

  /**
   * Persist auth data to state and localStorage.
   */
  const persistAuth = useCallback((authToken, authUser) => {
    setToken(authToken);
    setUser(authUser);
    localStorage.setItem(TOKEN_KEY, authToken);
    localStorage.setItem(USER_KEY, JSON.stringify(authUser));
  }, []);

  /**
   * Clear auth data from state and localStorage.
   */
  const clearAuth = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  /**
   * On mount, verify stored token by fetching profile.
   * Clears stale tokens automatically.
   */
  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const data = await getProfile();
        setUser(data.user);
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      } catch {
        clearAuth();
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [clearAuth]);

  /**
   * Log in with email and password.
   * @returns {Promise<Object>} API response
   */
  const login = async (email, password) => {
    const data = await loginUser({ email, password });
    if (data.success) {
      persistAuth(data.token, data.user);
    }
    return data;
  };

  /**
   * Register a new account.
   * @returns {Promise<Object>} API response
   */
  const register = async (userData) => {
    const data = await registerUser(userData);
    if (data.success) {
      persistAuth(data.token, data.user);
    }
    return data;
  };

  /**
   * Log out — clears all auth state.
   */
  const logout = () => {
    clearAuth();
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to access auth context. Must be used within AuthProvider.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
