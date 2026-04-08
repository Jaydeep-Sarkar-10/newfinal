import React, { createContext, useContext, useState, useCallback } from "react";

interface AuthUser {
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: AuthUser | null;
  setUser: (u: AuthUser | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem("approval_hub_user");
    return saved ? JSON.parse(saved) : null;
  });

  const handleSetUser = useCallback((u: AuthUser | null) => {
    setUser(u);
    if (u) localStorage.setItem("approval_hub_user", JSON.stringify(u));
    else localStorage.removeItem("approval_hub_user");
  }, []);

  const logout = useCallback(() => handleSetUser(null), [handleSetUser]);

  return (
    <AuthContext.Provider value={{ user, setUser: handleSetUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
