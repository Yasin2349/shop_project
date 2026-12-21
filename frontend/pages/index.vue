<template>
  <div>
    <!-- Hero -->
    <section class="container hero-section">
      <HeroSlider :slides="heroSlides" />
    </section>

    <!-- Trust strip -->
    <section class="container trust-strip" v-reveal>
      <div class="trust-item" v-for="t in trustItems" :key="t.title">
        <span class="trust-ic">{{ t.icon }}</span>
        <div>
          <strong>{{ t.title }}</strong>
          <p>{{ t.desc }}</p>
        </div>
      </div>
    </section>

    <GlazeDivider />

    <!-- Categories -->
    <section class="container" style="margin-top:8px">
      <p class="eyebrow" v-reveal>مسیر انتخاب</p>
      <h2 v-reveal>دسته‌بندی محصولات</h2>
      <div class="grid cols-4 cat-grid">
        <NuxtLink
          v-for="(c, i) in categories"
          :key="c.id"
          :to="`/category/${c.slug}`"
          class="cat-card"
          v-reveal
          :style="{ transitionDelay: `${i * 70}ms` }"
        >
          <img :src="c.image || '/images/placeholder.png'" :alt="c.name" />
          <div class="cat-overlay">
            <span>{{ c.name }}</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Featured products -->
    <section class="container" style="margin-top:64px">
      <div class="section-head">
        <div>
          <p class="eyebrow" v-reveal>دست‌چین‌شده</p>
          <h2 v-reveal>محصولات ویژه</h2>
        </div>
        <NuxtLink to="/category/sofal-va-sofalgari" class="btn ghost">مشاهده همه ←</NuxtLink>
      </div>
      <div class="grid cols-4">
        <ProductCard v-for="(p, i) in products.items" :key="p.id" :product="p" v-reveal :style="{ transitionDelay: `${(i % 4) * 70}ms` }" />
      </div>
      <p v-if="!products.items?.length" class="hint">هنوز محصول ویژه‌ای ثبت نشده — از پنل ادمین می‌توانید اضافه کنید.</p>
    </section>

    <GlazeDivider flip style="margin-top:64px" />

    <!-- About teaser -->
    <section class="container about-teaser">
      <div class="about-text" v-reveal>
        <p class="eyebrow">داستان ما</p>
        <h2>هر قطعه، روایت یک دست است</h2>
        <p class="muted lead">
          هر اثر در این فروشگاه با دست هنرمندان ایرانی شکل گرفته؛ نه دو محصول کاملاً یکسان، نه یک قطعه بی‌روح.
          خرید از اینجا یعنی سفارش مستقیم از کارگاه، بدون واسطه.
        </p>
        <NuxtLink to="/about" class="btn secondary">بیشتر بدانید</NuxtLink>
      </div>
      <div class="about-img" v-reveal>
        <img src="/images/sample-product.jpg" alt="ساخت دست‌ساز" />
      </div>
    </section>
  </div>
</template>

<script setup>
const { get } = useApi();

const { data: categoriesData } = await useAsyncData("home-categories", () => get("/categories"));
const categories = computed(() => categoriesData.value || []);

const { data: productsData } = await useAsyncData("home-featured", () => get("/products", { featured: "true", limit: 8 }));
const products = computed(() => productsData.value || { items: [] });

const { data: contentData } = await useAsyncData("home-content", () => get("/public/content"));
const content = computed(() => contentData.value || {});

const { data: seoData } = await useAsyncData("home-seo", () => get("/public/seo"));
const seo = computed(() => seoData.value || {});

useSeoMeta({
  title: () => seo.value.site_title || "دست‌ساز — صنایع دستی اصیل ایرانی",
  description: () => seo.value.site_description,
  ogImage: () => seo.value.og_image,
});

const heroSlides = [
  {
    eyebrow: "کلکسیون تازه",
    title: content.value.home_hero_title || "صنایع دستی اصیل ایرانی",
    subtitle: content.value.home_hero_subtitle || "خرید مستقیم از هنرمندان، با کیفیت تضمینی",
    cta: "مشاهده فروشگاه",
    href: "/category/sofal-va-sofalgari",
    image: "/images/sample-product.jpg",
  },
  {
    eyebrow: "ساخته‌شده با دست",
    title: "لعاب، خاک، صبر",
    subtitle: "هر قطعه سفالی، ساعت‌ها کار دست یک هنرمند را با خود دارد",
    cta: "درباره ما",
    href: "/about",
    image: "/images/og-cover.jpg",
  },
];

const trustItems = [
  { icon: "🤝", title: "خرید مستقیم", desc: "بدون واسطه، مستقیم از کارگاه هنرمند" },
  { icon: "🚚", title: "ارسال به سراسر کشور", desc: "بسته‌بندی ایمن مخصوص صنایع دستی" },
  { icon: "💳", title: "پرداخت ساده", desc: "کارت به کارت با راهنمای گام‌به‌گام" },
  { icon: "🎧", title: "پشتیبانی پاسخگو", desc: "از طریق تیکت، همیشه در دسترس" },
];
</script>

<style scoped>
.hero-section { margin-top: 20px; }

.trust-strip {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 40px;
}
.trust-item { display: flex; align-items: flex-start; gap: 12px; }
.trust-ic { font-size: 26px; }
.trust-item strong { display: block; font-size: 14px; margin-bottom: 4px; }
.trust-item p { margin: 0; font-size: 13px; color: var(--ink-soft); line-height: 1.7; }
@media (max-width: 900px) { .trust-strip { grid-template-columns: repeat(2, 1fr); } }

.section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 20px; }

.cat-grid { margin-top: 20px; }
.cat-card { position: relative; border-radius: var(--radius); overflow: hidden; aspect-ratio: 4/3; }
.cat-card img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.cat-card:hover img { transform: scale(1.08); }
.cat-overlay {
  position: absolute; inset: 0; background: linear-gradient(0deg, rgba(20,15,12,.72), transparent 60%);
  display: flex; align-items: flex-end; padding: 14px; color: #fff; font-weight: 700; font-size: 15px;
}

.about-teaser { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; margin-top: 8px; }
.lead { line-height: 2; margin: 16px 0 24px; }
.about-img img { border-radius: var(--radius); box-shadow: var(--shadow-lift); }
@media (max-width: 800px) { .about-teaser { grid-template-columns: 1fr; } }
</style>
