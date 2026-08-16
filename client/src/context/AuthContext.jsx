import { createContext, useState, useEffect } from "react";
import { currentUser } from "../api/authApi.js";

export const AuthContext = createContext(null);

const TOKEN_STORAGE_KEY = "braid_token";
const USER_STORAGE_KEY = "braid_user";

function normalizeUser(userData) {
  if (!userData) return null;

  return {
    id: userData.id || userData._id,
    name: userData.userName || userData.name || userData.email || "User",
    userName: userData.userName || userData.name || userData.email || "User",
    email: userData.email,
    ...userData,
  };
}

function getStoredUser() {
  if (typeof window === "undefined") return null;

  try {
    const savedUser = localStorage.getItem(USER_STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
}

function persistUser(userData) {
  if (typeof window === "undefined") return;

  if (userData) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(normalizeUser(userData)));
  } else {
    localStorage.removeItem(USER_STORAGE_KEY);
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => normalizeUser(getStoredUser()));
  const [loading, setLoading] = useState(true);

  function setAuthUser(userData) {
    const normalizedUser = normalizeUser(userData);
    setUser(normalizedUser);
    persistUser(normalizedUser);
  }

  useEffect(() => {
    async function restoreSession() {
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      const storedUser = getStoredUser();

      if (!token) {
        persistUser(null);
        setLoading(false);
        return;
      }

      if (storedUser) {
        setAuthUser(storedUser);
      }

      try {
        const response = await currentUser();
        setAuthUser(response?.data?.user);
      } catch (error) {
        const status = error?.response?.status;

        if (status === 401 || status === 403) {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          persistUser(null);
          setUser(null);
        } else if (!storedUser) {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          persistUser(null);
          setUser(null);
        }
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  async function login(userData, token) {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }

    if (userData) {
      setAuthUser(userData);
      return;
    }

    try {
      const response = await currentUser();
      setAuthUser(response?.data?.user);
    } catch (error) {
      const status = error?.response?.status;

      if (status === 401 || status === 403) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        persistUser(null);
        setUser(null);
      }
    }
  }

  function logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    persistUser(null);
    setUser(null);
  }

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    setUser: setAuthUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
