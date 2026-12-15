import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null); //bikin context global

export const AuthProvider = ({ children }) => { //nanti AuthProvider bakal bungkus app jika membutuhkan login required
  const [user, setUser] = useState(null);
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    try {
      const [userData, roleData, permissionData] = await Promise.all([  //promise.all karena data user, role dan permission bisa diambil secara bersamaan setelah login
        authService.getMe(),
        authService.getRoles(),
        authService.getPermissions(),
      ]);

      setUser(userData);
      setRoles(roleData);
      setPermissions(permissionData.permissions);
    }
    catch {
      localStorage.removeItem("access_token");
      setUser(null);
      setRoles([]);
      setPermissions([]);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setLoading(false);
      return;
    }

    loadUser().finally(() => {
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener(
      "auth:unauthorized",
      handleUnauthorized
    );

    return () => {
      window.removeEventListener(
        "auth:unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  const login = async (username, password) => {
    const data = await authService.login(username, password);

    localStorage.setItem("access_token", data.access_token);

    await loadUser();

    return true;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);

    localStorage.setItem("access_token", data.access_token);

    await loadUser();

    return true;
  };

  const updateProfile = async (payload) => {
    const updatedUser = await authService.updateMe(payload);

    setUser(updatedUser);

    return updatedUser;
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setUser(null);
    setRoles([]);
    setPermissions([]);
  };

  const hasPermission = (permission) => {
    return permissions.includes(permission);
  };

  const hasRole = (role) => {
    return roles.some((item) => item.name === role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        roles,
        permissions,
        loading,
        login,
        register,
        updateProfile,
        logout,
        hasPermission,
        hasRole,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};