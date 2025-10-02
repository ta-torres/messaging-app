const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
import type { User, SignupFormData } from "../types/index";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const api = {
  auth: {
    login: (username: string, password: string) =>
      fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      }),

    signup: (userData: SignupFormData) =>
      fetch(`${API_BASE}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      }),

    profile: () =>
      fetch(`${API_BASE}/users/profile`, {
        headers: getAuthHeaders(),
      }),
  },

  users: {
    search: (query: string) =>
      fetch(`${API_BASE}/users/search?q=${encodeURIComponent(query)}`, {
        headers: getAuthHeaders(),
      }),

    getAll: () =>
      fetch(`${API_BASE}/users`, {
        headers: getAuthHeaders(),
      }),

    updateProfile: (userData: Partial<User>) =>
      fetch(`${API_BASE}/users/profile`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(userData),
      }),

    getUserById: (id: string) =>
      fetch(`${API_BASE}/users/${id}`, {
        headers: getAuthHeaders(),
      }),
  },

  messages: {
    getConversation: (userId: string) =>
      fetch(`${API_BASE}/messages/conversation/${userId}`, {
        headers: getAuthHeaders(),
      }),

    getConversations: () =>
      fetch(`${API_BASE}/messages/conversations`, {
        headers: getAuthHeaders(),
      }),

    send: (receiverId: string, content: string) =>
      fetch(`${API_BASE}/messages/send`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ receiverId, content }),
      }),
  },
};
