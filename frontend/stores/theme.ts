import { defineStore } from "pinia";

export const useThemeStore = defineStore("theme", {
  state: () => ({ mode: "light" as "light" | "dark" }),
  actions: {
    init() {
      if (!import.meta.client) return;
      const saved = localStorage.getItem("theme");
      const preferred = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      this.mode = preferred as "light" | "dark";
      this.apply();
    },
    toggle() {
      this.mode = this.mode === "light" ? "dark" : "light";
      if (import.meta.client) localStorage.setItem("theme", this.mode);
      this.apply();
    },
    apply() {
      if (import.meta.client) document.documentElement.setAttribute("data-theme", this.mode);
    },
  },
});
