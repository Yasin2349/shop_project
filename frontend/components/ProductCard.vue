<template>
  <div class="product-card">
    <NuxtLink :to="`/product/${product.slug}`" class="thumb-link">
      <span v-if="discountPct" class="badge-discount">٪{{ discountPct }}-</span>
      <img :src="image" :alt="product.name" loading="lazy" class="thumb" />
    </NuxtLink>
    <div class="body">
      <NuxtLink :to="`/product/${product.slug}`"><h3>{{ product.name }}</h3></NuxtLink>
      <div class="price-row">
        <span class="price">{{ formatPrice(product.price) }} <small>تومان</small></span>
        <span v-if="product.compareAtPrice" class="old-price">{{ formatPrice(product.compareAtPrice) }}</span>
      </div>
      <button class="btn add-btn" :disabled="product.stock < 1" @click="quickAdd">
        {{ product.stock < 1 ? "ناموجود" : added ? "اضافه شد ✓" : "افزودن به سبد" }}
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ product: { type: Object, required: true } });
const cart = useCartStore();
const added = ref(false);

const image = computed(() => (props.product.images && props.product.images[0]) || "/images/placeholder.png");
const discountPct = computed(() => {
  if (!props.product.compareAtPrice) return 0;
  return Math.round(100 - (props.product.price / props.product.compareAtPrice) * 100);
});

function quickAdd() {
  cart.add({
    productId: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: image.value,
    quantity: 1,
  });
  added.value = true;
  setTimeout(() => (added.value = false), 1600);
}

function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}
</script>

<style scoped>
.product-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  overflow: hidden; transition: transform .25s ease, box-shadow .25s ease;
}
.product-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lift); }
.thumb-link { position: relative; display: block; overflow: hidden; aspect-ratio: 1/1; background: var(--bg-alt); }
.thumb { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.product-card:hover .thumb { transform: scale(1.07); }
.badge-discount {
  position: absolute; top: 10px; right: 10px; background: var(--clay); color: #fff;
  font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 999px; z-index: 2;
}
.body { padding: 14px; }
.body h3 { font-size: 14px; margin: 0 0 8px; min-height: 38px; line-height: 1.5; }
.price-row { display: flex; align-items: baseline; gap: 8px; margin-bottom: 10px; }
.price { font-weight: 800; color: var(--clay); font-size: 15px; }
.price small { font-weight: 500; font-size: 11px; }
.old-price { text-decoration: line-through; color: var(--ink-soft); font-size: 12px; }
.add-btn { width: 100%; padding: 9px; font-size: 13px; }
</style>
