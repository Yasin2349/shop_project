<template>
  <nav class="bottom-bar">
    <NuxtLink to="/category/sofal-va-sofalgari" class="tab" active-class="active">
      <span class="ic">🏺</span>
      <span class="label">فروشگاه</span>
    </NuxtLink>
    <NuxtLink to="/tickets" class="tab" active-class="active">
      <span class="ic">🎫</span>
      <span class="label">تیکت</span>
    </NuxtLink>
    <NuxtLink to="/cart" class="tab cart-tab" active-class="active">
      <span class="ic">
        🛍️
        <span v-if="cart.totalItems" class="badge">{{ cart.totalItems }}</span>
      </span>
      <span class="label">سبد خرید</span>
    </NuxtLink>
    <NuxtLink to="/account" class="tab" active-class="active">
      <span class="ic">👤</span>
      <span class="label">حساب من</span>
    </NuxtLink>
  </nav>
</template>

<script setup>
const cart = useCartStore();
cart.load();
</script>

<style scoped>
.bottom-bar {
  position: fixed; bottom: 0; right: 0; left: 0; z-index: 50;
  display: none;
  background: var(--glass-bg);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border-top: 1px solid var(--glass-border);
  padding: 8px 6px calc(8px + env(safe-area-inset-bottom));
  justify-content: space-around;
  box-shadow: 0 -8px 24px rgba(0,0,0,.06);
}
@media (max-width: 900px) { .bottom-bar { display: flex; } }

.tab {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  color: var(--ink-soft); font-size: 11px; font-weight: 600; padding: 6px 10px; border-radius: 14px;
  transition: color .2s ease, background .2s ease;
  position: relative;
}
.tab .ic { font-size: 20px; position: relative; }
.tab.active, .tab.router-link-exact-active { color: var(--clay); background: var(--bg-alt); }

.badge {
  position: absolute; top: -6px; left: -10px; background: var(--clay); color: #fff;
  font-size: 9px; min-width: 15px; height: 15px; border-radius: 999px; display: flex; align-items: center; justify-content: center; padding: 0 3px;
}
</style>
