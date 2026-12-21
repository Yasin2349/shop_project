<template>
  <div class="container page" v-if="product">
    <nav class="crumbs">
      <NuxtLink to="/">خانه</NuxtLink> /
      <NuxtLink v-if="product.category" :to="`/category/${product.category.slug}`">{{ product.category.name }}</NuxtLink> /
      <span>{{ product.name }}</span>
    </nav>

    <div class="product-detail">
      <div class="gallery" v-reveal>
        <img :src="mainImage" :alt="product.name" class="main-image" />
      </div>
      <div class="info" v-reveal :style="{ transitionDelay: '90ms' }">
        <h1>{{ product.name }}</h1>
        <div class="price-row">
          <span class="price">{{ formatPrice(product.price) }} <small>تومان</small></span>
          <span v-if="product.compareAtPrice" class="old-price">{{ formatPrice(product.compareAtPrice) }}</span>
        </div>
        <p class="desc">{{ product.description }}</p>
        <p v-if="product.stock > 0" class="stock ok">● موجود در انبار ({{ product.stock }} عدد)</p>
        <p v-else class="stock out">● ناموجود</p>

        <div class="qty-row">
          <label>تعداد:</label>
          <div class="stepper">
            <button type="button" @click="qty = Math.max(1, qty - 1)">−</button>
            <span>{{ qty }}</span>
            <button type="button" @click="qty = Math.min(product.stock, qty + 1)">+</button>
          </div>
        </div>

        <button class="btn add-btn" :disabled="product.stock < 1" @click="addToCart">
          {{ added ? "به سبد اضافه شد ✓" : "افزودن به سبد خرید" }}
        </button>

        <div class="trust-mini">
          <span>🤝 خرید مستقیم از هنرمند</span>
          <span>🚚 ارسال به سراسر کشور</span>
        </div>
      </div>
    </div>
  </div>
  <div class="container page" v-else><p>محصول یافت نشد.</p></div>
</template>

<script setup>
const route = useRoute();
const { get } = useApi();
const cart = useCartStore();

const { data } = await useAsyncData(`product-${route.params.slug}`, () => get(`/products/${route.params.slug}`));
const product = computed(() => data.value);

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: "محصول یافت نشد" });
}

const qty = ref(1);
const added = ref(false);
const mainImage = computed(() => (product.value.images && product.value.images[0]) || "/images/placeholder.png");

function addToCart() {
  cart.add({
    productId: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: mainImage.value,
    quantity: qty.value || 1,
  });
  added.value = true;
  setTimeout(() => (added.value = false), 2000);
}

function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}

useSeoMeta({
  title: () => product.value?.metaTitle || product.value?.name,
  description: () => product.value?.metaDescription || product.value?.description,
  ogImage: () => mainImage.value,
});
</script>

<style scoped>
.page { padding-top: 20px; }
.crumbs { font-size: 13px; color: var(--ink-soft); margin-bottom: 20px; display: flex; gap: 6px; }
.crumbs a { color: var(--ink-soft); }
.crumbs a:hover { color: var(--clay); }

.product-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.gallery { border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow-lift); }
.main-image { width: 100%; aspect-ratio: 1/1; object-fit: cover; }

.price-row { display: flex; align-items: baseline; gap: 12px; margin: 12px 0; }
.price { font-size: 26px; font-weight: 800; color: var(--clay); }
.price small { font-size: 13px; font-weight: 500; }
.old-price { text-decoration: line-through; color: var(--ink-soft); }

.desc { line-height: 1.9; color: var(--ink-soft); margin-bottom: 16px; }
.stock.ok { color: var(--sage); font-weight: 600; }
.stock.out { color: #c0392b; font-weight: 600; }

.qty-row { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
.stepper { display: flex; align-items: center; border: 1px solid var(--border); border-radius: 999px; overflow: hidden; }
.stepper button { width: 34px; height: 34px; border: none; background: var(--bg-alt); font-size: 16px; }
.stepper span { min-width: 34px; text-align: center; font-weight: 700; }

.add-btn { width: 100%; padding: 14px; font-size: 15px; margin-bottom: 20px; }
.trust-mini { display: flex; gap: 18px; font-size: 13px; color: var(--ink-soft); flex-wrap: wrap; }

@media (max-width: 700px) { .product-detail { grid-template-columns: 1fr; } }
</style>
