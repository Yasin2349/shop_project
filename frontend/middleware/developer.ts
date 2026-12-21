export default defineNuxtRouteMiddleware((to) => {
  if (!import.meta.client) return;
  if (to.path === "/developer/login") return;

  const store = useAuthStore();
  store.init();
  if (!store.user || store.user.role !== "developer") {
    return navigateTo("/developer/login");
  }
});
