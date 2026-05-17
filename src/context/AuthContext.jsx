import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getStorage, setStorage, KEYS } from '../utils/storage';
import { updateLeaderboard } from '../utils/scoring';

const AuthContext = createContext(null);

const hashPassword = async (password) => {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
};

const getPublicUser = (user) => {
  const publicUser = { ...user };
  delete publicUser.password;
  delete publicUser.passwordHash;
  return publicUser;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = getStorage(KEYS.CURRENT_USER);
    if (stored) {
      setCurrentUser(getPublicUser(stored));
    }
    setLoading(false);
  }, []);

  const register = useCallback(async ({ name, email, password, careerInterest }) => {
    const users = getStorage(KEYS.USERS) || [];
    if (users.find((u) => u.email === email)) {
      return { success: false, error: 'Email already registered.' };
    }
    const passwordHash = await hashPassword(password);
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      passwordHash,
      careerInterest,
      avatar: name.charAt(0).toUpperCase(),
      createdAt: new Date().toISOString(),
      streak: 1,
      lastActive: new Date().toDateString(),
      selectedRole: null,
      badges: [],
      contributionScore: 0,
      learningHours: 0,
    };
    const publicUser = getPublicUser(newUser);
    setStorage(KEYS.USERS, [...users, newUser]);
    setStorage(KEYS.CURRENT_USER, publicUser);
    setCurrentUser(publicUser);
    updateLeaderboard();
    return { success: true };
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const users = getStorage(KEYS.USERS) || [];
    const passwordHash = await hashPassword(password);
    const user = users.find((u) => u.email === email && (u.passwordHash === passwordHash || u.password === password));
    if (!user) {
      return { success: false, error: 'Invalid email or password.' };
    }
    // Update streak
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    let updatedUser = { ...user };
    if (user.lastActive !== today) {
      if (user.lastActive === yesterday) {
        updatedUser.streak = (user.streak || 0) + 1;
      } else if (user.lastActive !== today) {
        updatedUser.streak = 1;
      }
      updatedUser.lastActive = today;
    }
    updatedUser = { ...updatedUser, passwordHash };
    delete updatedUser.password;
    const updatedUsers = users.map((u) => (u.id === user.id ? updatedUser : u));
    setStorage(KEYS.USERS, updatedUsers);
    const publicUser = getPublicUser(updatedUser);
    setStorage(KEYS.CURRENT_USER, publicUser);
    setCurrentUser(publicUser);
    updateLeaderboard();
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setStorage(KEYS.CURRENT_USER, null);
    setCurrentUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    const users = getStorage(KEYS.USERS) || [];
    const updatedUser = { ...currentUser, ...updates };
    const updatedUsers = users.map((u) => (u.id === currentUser.id ? updatedUser : u));
    setStorage(KEYS.USERS, updatedUsers);
    setStorage(KEYS.CURRENT_USER, updatedUser);
    setCurrentUser(updatedUser);
    updateLeaderboard();
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
