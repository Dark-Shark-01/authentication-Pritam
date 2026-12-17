import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createDemoToken, inspectDemoToken } from './token.js';

const AuthContext = createContext(null);
const STORAGE_KEY = 'vault_auth_session';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Remembered sessions live in localStorage; temporary sessions use sessionStorage.
    const saved = localStorage.getItem(STORAGE_KEY);
    const temporary = sessionStorage.getItem(STORAGE_KEY);
    const raw = saved || temporary;
    if (raw) {
      try {
        const session = JSON.parse(raw);
        const result = inspectDemoToken(session.token);
        if (result.valid) {
          setUser({ username: result.payload.sub, loginAt: session.loginAt });
          setToken(session.token);
          setRememberMe(Boolean(saved));
        } else {
          localStorage.removeItem(STORAGE_KEY);
          sessionStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        sessionStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsChecking(false);
  }, []);

  const login = (username, password, shouldRemember) => {
    const cleanUsername = username.trim();
    if (!cleanUsername) throw new Error('Please enter your username.');
    if (!password) throw new Error('Please enter your password.');

    // Assignment demo: accepts any non-empty username/password. No password is stored.
    const newToken = createDemoToken(cleanUsername, shouldRemember);
    const session = { token: newToken, loginAt: new Date().toISOString() };
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    (shouldRemember ? localStorage : sessionStorage).setItem(STORAGE_KEY, JSON.stringify(session));
    setUser({ username: cleanUsername, loginAt: session.loginAt });
    setToken(newToken);
    setRememberMe(shouldRemember);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setToken('');
    setRememberMe(false);
  };

  const tokenInfo = useMemo(() => token ? inspectDemoToken(token) : { valid: false, reason: 'No active token' }, [token]);
  return (
    <AuthContext.Provider value={{ user, token, rememberMe, isChecking, tokenInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
