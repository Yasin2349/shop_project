<template>
  <div>
    <TopNav />
    <main><slot /></main>
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <p class="footer-logo"><span class="mark">دست</span>ساز</p>
          <p class="muted footer-about">{{ content.footer_about || "فروشگاه صنایع دستی" }}</p>
        </div>
        <div>
          <h4>دسترسی سریع</h4>
          <NuxtLink to="/">خانه</NuxtLink>
          <NuxtLink to="/about">درباره ما</NuxtLink>
          <NuxtLink to="/tickets">پشتیبانی</NuxtLink>
        </div>
        <div>
          <h4>حساب</h4>
          <NuxtLink to="/account">پیگیری سفارش</NuxtLink>
          <NuxtLink to="/cart">سبد خرید</NuxtLink>
        </div>
      </div>
      <div class="container">
        <p class="muted copyright">© {{ new Date().getFullYear() }} دست‌ساز — تمامی حقوق محفوظ است</p>
      </div>
    </footer>
    <BottomTabBar />
  </div>
</template>

<script setup>
const { get } = useApi();
const { data } = await useAsyncData("public-content", () => get("/public/content"));
const content = computed(() => data.value || {});
</script>

<style scoped>
.site-footer { margin-top: 64px; padding: 48px 0 24px; background: var(--bg-alt); border-top: 1px solid var(--border); }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 32px; margin-bottom: 32px; }
.footer-logo { font-family: var(--font-display); font-size: 22px; margin: 0 0 8px; }
.footer-logo .mark { color: var(--clay); }
.footer-about { line-height: 1.9; max-width: 360px; }
.site-footer h4 { font-size: 14px; margin: 0 0 12px; }
.site-footer a { display: block; color: var(--ink-soft); font-size: 14px; margin-bottom: 8px; transition: color .2s ease; }
.site-footer a:hover { color: var(--clay); }
.copyright { font-size: 13px; padding-top: 20px; border-top: 1px solid var(--border); }
@media (max-width: 700px) { .footer-grid { grid-template-columns: 1fr; } }
</style>
