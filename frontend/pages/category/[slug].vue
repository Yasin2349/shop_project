<template>
  <div v-if="category">
    <section class="cat-hero" :style="{ backgroundImage: `linear-gradient(120deg, rgba(20,15,12,.6), rgba(20,15,12,.25)), url(${category.image || '/images/placeholder.png'})` }">
      <div class="container">
        <p class="eyebrow" style="color:#f3ead9">دسته‌بندی</p>
        <h1>{{ category.name }}</h1>
        <p v-if="category.description" class="cat-desc">{{ category.description }}</p>
      </div>
    </section>

    <div class="container page">
      <div class="grid cols-4">
        <ProductCard
          v-for="(p, i) in category.products"
          :key="p.id"
          :product="{ ...p, images: JSON.parse(p.images || '[]') }"
          v-reveal
          :style="{ transitionDelay: `${(i % 4) * 70}ms` }"
        />
      </div>
      <p v-if="!category.products.length" class="hint">محصولی در این دسته‌بندی ثبت نشده است.</p>
    </div>
  </div>
  <div v-else class="container page"><p>دسته‌بندی یافت نشد.</p></div>
</template>

<script setup>
const route = useRoute();
const { get } = useApi();

const { data } = await useAsyncData(`category-${route.params.slug}`, () => get(`/categories/${route.params.slug}`));
const category = computed(() => data.value);

if (!category.value) {
  throw createError({ statusCode: 404, statusMessage: "دسته‌بندی یافت نشد" });
}

useSeoMeta({
  title: () => category.value?.metaTitle || category.value?.name,
  description: () => category.value?.metaDescription || category.value?.description,
});
</script>

<style scoped>
.cat-hero {
  background-size: cover; background-position: center; padding: 64px 0; color: #fff;
}
.cat-hero h1 { color: #fff; margin: 8px 0; }
.cat-desc { max-width: 560px; opacity: .92; line-height: 1.8; }
.page { padding-top: 32px; }
</style>
