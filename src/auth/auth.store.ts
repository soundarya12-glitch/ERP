import { create } from "zustand";
import { loginApi, meApi } from "./auth.api";

type User = {
  id: string;
  email: string;
  is_owner: boolean;
  is_employee: boolean;
  organization: {
    id: string;
    name: string;
    code: string;
  };
};

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loadUser: () => Promise<void>;
  loginWithTokens: (access: string, refresh: string) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email, password) => {
    const data = await loginApi(email, password);

    localStorage.setItem("access_token", data.access);
    localStorage.setItem("refresh_token", data.refresh);

    const user = await meApi();
    set({ user, isAuthenticated: true, isLoading: false });
  },

  loginWithTokens: async (access: string, refresh: string) => {
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);

    const user = await meApi();
    set({ user, isAuthenticated: true, isLoading: false });
  },

  loadUser: async () => {
    try {
      const user = await meApi();
      set({ user, isAuthenticated: true, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  logout: () => {
    localStorage.clear();
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
}));
