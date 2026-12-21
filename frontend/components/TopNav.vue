<template>
  <header class="topnav" :class="{ scrolled }">
    <div class="container inner">
      <NuxtLink to="/" class="logo"><span class="mark">دست</span>ساز</NuxtLink>

      <nav class="links">
        <NuxtLink to="/">خانه</NuxtLink>
        <NuxtLink to="/category/sofal-va-sofalgari">فروشگاه</NuxtLink>
        <NuxtLink to="/about">درباره ما</NuxtLink>
        <NuxtLink to="/tickets">پشتیبانی</NuxtLink>
      </nav>

      <div class="actions">
        <button class="icon-btn" @click="theme.toggle" :aria-label="theme.mode === 'dark' ? 'حالت روشن' : 'حالت تیره'">
          <span v-if="theme.mode === 'dark'">☀️</span>
          <span v-else>🌙</span>
        </button>
        <NuxtLink to="/account" class="icon-btn">👤</NuxtLink>
        <NuxtLink to="/cart" class="icon-btn cart">
          🛍️
          <span v-if="cart.totalItems" class="badge">{{ cart.totalItems }}</span>
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
const theme = useThemeStore();
const cart = useCartStore();
cart.load();

const scrolled = ref(false);
function onScroll() { scrolled.value = window.scrollY > 12; }
onMounted(() => {
  theme.init();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<style scoped>
.topnav {
  position: sticky; top: 0; z-index: 40;
  background: var(--glass-bg);
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  border-bottom: 1px solid var(--glass-border);
  transition: box-shadow .25s ease;
}
.topnav.scrolled { box-shadow: 0 6px 24px rgba(0,0,0,.08); }
.inner { display: flex; align-items: center; justify-content: space-between; height: 68px; }
.logo { font-family: var(--font-display); font-size: 22px; color: var(--ink); }
.logo .mark { color: var(--clay); }

.links { display: flex; gap: 28px; font-weight: 600; font-size: 14.5px; }
.links a { color: var(--ink-soft); position: relative; padding: 6px 0; transition: color .2s ease; }
.links a:hover, .links a.router-link-active { color: var(--clay); }
.links a.router-link-active::after {
  content: ""; position: absolute; bottom: -4px; right: 0; left: 0; height: 2px; background: var(--gold); border-radius: 2px;
}

.actions { display: flex; align-items: center; gap: 8px; }
.icon-btn {
  position: relative; width: 40px; height: 40px; border-radius: 50%; border: none;
  background: transparent; display: flex; align-items: center; justify-content: center;
  font-size: 18px; transition: background .2s ease, transform .15s ease;
}
.icon-btn:hover { background: var(--bg-alt); transform: translateY(-1px); }
.badge {
  position: absolute; top: -2px; left: -2px; background: var(--clay); color: #fff;
  font-size: 10px; min-width: 16px; height: 16px; border-radius: 999px; display: flex; align-items: center; justify-content: center; padding: 0 4px;
}

@media (max-width: 900px) { .links { display: none; } }
</style>
