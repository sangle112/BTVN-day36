import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  login: (token, user) =>
    set({
      token,
      user,
      isAuthenticated: true,
      isLoading: false,
    }),

  restoreAuth: (token, user) =>
    set({
      token,
      user,
      isAuthenticated: true,
      isLoading: false,
    }),

  logout: () =>
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    }),

  setLoading: (value) => set({ isLoading: value }),
}));
