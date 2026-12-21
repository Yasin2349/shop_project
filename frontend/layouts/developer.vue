<template>
  <div class="admin-shell">
    <aside class="admin-sidebar">
      <h3 style="margin-top:0">پنل فنی / برنامه‌نویس</h3>
      <NuxtLink to="/developer">داشبورد</NuxtLink>
      <NuxtLink to="/developer/seo">تنظیمات SEO</NuxtLink>
      <NuxtLink to="/developer/technical">تنظیمات فنی</NuxtLink>
      <button class="btn danger" style="width:100%;margin-top:24px" @click="logout">خروج</button>
    </aside>
    <div class="admin-main">
      <slot />
    </div>
  </div>
</template>

<script setup>
const auth = useAuthStore();
function logout() {
  auth.logout();
  navigateTo("/developer/login");
}
</script>
