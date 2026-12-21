<template>
  <div class="container page">
    <h1>سبد خرید</h1>

    <div v-if="cart.items.length" class="cart-grid">
      <div class="cart-list">
        <div class="card cart-row" v-for="item in cart.items" :key="item.productId" v-reveal>
          <img :src="item.image || '/images/placeholder.png'" />
          <div class="grow">
            <p class="name">{{ item.name }}</p>
            <p class="price">{{ formatPrice(item.price) }} تومان</p>
          </div>
          <div class="stepper">
            <button type="button" @click="cart.updateQuantity(item.productId, item.quantity - 1)">−</button>
            <span>{{ item.quantity }}</span>
            <button type="button" @click="cart.updateQuantity(item.productId, item.quantity + 1)">+</button>
          </div>
          <button class="btn ghost" @click="cart.remove(item.productId)">حذف</button>
        </div>
      </div>

      <div class="card summary" v-reveal :style="{ transitionDelay: '80ms' }">
        <h3>خلاصه سفارش</h3>
        <div class="row"><span>تعداد اقلام</span><span>{{ cart.totalItems }}</span></div>
        <div class="row total"><span>مجموع</span><strong>{{ formatPrice(cart.totalPrice) }} تومان</strong></div>
        <NuxtLink to="/checkout" class="btn" style="width:100%;text-align:center;margin-top:12px">ادامه و ثبت سفارش</NuxtLink>
      </div>
    </div>

    <div v-else class="empty-state">
      <span class="empty-ic">🛍️</span>
      <p>سبد خرید شما خالی است.</p>
      <NuxtLink to="/" class="btn">مشاهده محصولات</NuxtLink>
    </div>
  </div>
</template>

<script setup>
const cart = useCartStore();
onMounted(() => cart.load());

function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}

useSeoMeta({ title: "سبد خرید" });
</script>

<style scoped>
.page { padding-top: 24px; }
.cart-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; align-items: start; }
.cart-list { display: flex; flex-direction: column; gap: 12px; }
.cart-row { display: flex; align-items: center; gap: 14px; }
.cart-row img { width: 68px; height: 68px; object-fit: cover; border-radius: 12px; background: var(--bg-alt); }
.grow { flex: 1; }
.name { font-weight: 700; margin: 0; }
.price { color: var(--clay); margin: 4px 0 0; font-size: 14px; }
.stepper { display: flex; align-items: center; border: 1px solid var(--border); border-radius: 999px; overflow: hidden; }
.stepper button { width: 30px; height: 30px; border: none; background: var(--bg-alt); }
.stepper span { min-width: 28px; text-align: center; font-size: 13px; font-weight: 700; }

.summary h3 { margin-top: 0; }
.row { display: flex; justify-content: space-between; font-size: 14px; margin: 10px 0; color: var(--ink-soft); }
.row.total { font-size: 16px; color: var(--ink); border-top: 1px solid var(--border); padding-top: 12px; }

.empty-state { text-align: center; padding: 80px 0; }
.empty-ic { font-size: 48px; display: block; margin-bottom: 12px; }

@media (max-width: 800px) { .cart-grid { grid-template-columns: 1fr; } }
</style>
