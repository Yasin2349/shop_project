import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as null | { id: number; email: string; role: string; name?: string },
  }),
  actions: {
    init() {
      if (!import.meta.client) return;
      const raw = localStorage.getItem("user");
      if (raw) this.user = JSON.parse(raw);
    },
    setSession(token: string, user: any) {
      this.user = user;
      if (import.meta.client) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
      }
    },
    logout() {
      this.user = null;
      if (import.meta.client) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    },
  },
});
