import React, { createContext, useState, useEffect } from "react";
import { getCurrentUser, logout } from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = getCurrentUser();
      if (storedUser && storedUser.token) {
        setUser(storedUser);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }

    // Escuta mudanças no localStorage (logout em outra aba, etc)
    const handleStorage = () => {
      const updatedUser = getCurrentUser();
      setUser(updatedUser);
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a192f] text-[#00ffff] text-xl font-semibold">
        Verificando login...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
}
