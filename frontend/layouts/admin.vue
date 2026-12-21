<template>
  <div class="admin-shell">
    <aside class="admin-sidebar">
      <h3 style="margin-top:0">پنل مدیریت فروشگاه</h3>
      <NuxtLink to="/admin">داشبورد</NuxtLink>
      <NuxtLink to="/admin/products">محصولات</NuxtLink>
      <NuxtLink to="/admin/categories">دسته‌بندی‌ها</NuxtLink>
      <NuxtLink to="/admin/orders">سفارش‌ها</NuxtLink>
      <NuxtLink to="/admin/tickets">تیکت‌های پشتیبانی</NuxtLink>
      <NuxtLink to="/admin/cards">کارت بانکی</NuxtLink>
      <NuxtLink to="/admin/content">متن‌های سایت</NuxtLink>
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
  navigateTo("/admin/login");
}
</script>
