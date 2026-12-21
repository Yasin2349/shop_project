export default defineNuxtRouteMiddleware((to) => {
  if (!import.meta.client) return;
  if (to.path === "/admin/login") return;

  const store = useAuthStore();
  store.init();
  if (!store.user || store.user.role !== "admin") {
    return navigateTo("/admin/login");
  }
});
