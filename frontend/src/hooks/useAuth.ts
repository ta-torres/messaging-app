import { useState, useEffect } from "react";
import { api } from "../lib/api";
import type { User, SignupFormData } from "../types";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (
    username: string,
    password: string,
  ): Promise<boolean> => {
    try {
      const response = await api.auth.login(username, password);

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const signup = async (userData: SignupFormData): Promise<boolean> => {
    try {
      const response = await api.auth.signup(userData);

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Registration error:", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const updateProfile = async (userData: Partial<User>): Promise<boolean> => {
    try {
      const response = await api.users.updateProfile(userData);

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Profile update error:", error);
      return false;
    }
  };

  const verifyToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.auth.profile();

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        localStorage.removeItem("token");
      }
    } catch (error) {
      console.error("Token verification error:", error);
      localStorage.removeItem("token");
    }
    setLoading(false);
  };

  const getToken = () => localStorage.getItem("token");

  const setUserData = (userData: User) => {
    setUser(userData);
  };

  useEffect(() => {
    verifyToken();
  }, []);

  return {
    user,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    getToken,
    setUser: setUserData,
    isAuthenticated: !!user,
  };
};
