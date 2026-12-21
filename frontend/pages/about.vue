<template>
  <div>
    <section class="hero-about container">
      <p class="eyebrow" v-reveal>درباره دست‌ساز</p>
      <h1 v-reveal>از خاک تا خانه‌ی شما</h1>
      <p class="lead" v-reveal>
        دست‌ساز محلی برای دیده‌شدن هنرمندانی است که با صبر و مهارت، خاک و پارچه و چوب را به اثر تبدیل می‌کنند.
        ما واسطه نیستیم؛ پلی هستیم بین کارگاه و خانه‌ی شما.
      </p>
    </section>

    <section class="container timeline">
      <div class="step" v-for="(s, i) in steps" :key="s.title" v-reveal :style="{ transitionDelay: `${i * 90}ms` }">
        <div class="step-num">{{ s.num }}</div>
        <div>
          <h3>{{ s.title }}</h3>
          <p class="muted">{{ s.text }}</p>
        </div>
      </div>
    </section>

    <GlazeDivider />

    <section class="container values">
      <h2 v-reveal>چیزی که برایمان مهم است</h2>
      <div class="grid cols-3" style="margin-top:24px">
        <div class="card value-card" v-for="(v, i) in values" :key="v.title" v-reveal :style="{ transitionDelay: `${i * 100}ms` }">
          <span class="value-ic">{{ v.icon }}</span>
          <h3>{{ v.title }}</h3>
          <p class="muted">{{ v.text }}</p>
        </div>
      </div>
    </section>

    <section class="container cta-band" v-reveal>
      <h2>می‌خواهید کار خودتان را هم عرضه کنید؟</h2>
      <p class="muted">اگر هنرمند صنایع دستی هستید، از طریق تیکت پشتیبانی با ما در تماس باشید.</p>
      <NuxtLink to="/tickets" class="btn">ارسال درخواست همکاری</NuxtLink>
    </section>
  </div>
</template>

<script setup>
const steps = [
  { num: "۰۱", title: "انتخاب خاک", text: "هر اثر با انتخاب دقیق مواد اولیه از منطقه اصیل خودش شروع می‌شود." },
  { num: "۰۲", title: "شکل‌گیری با دست", text: "بدون قالب صنعتی؛ هر قطعه زیر دست هنرمند شکل می‌گیرد و کمی با بقیه فرق دارد." },
  { num: "۰۳", title: "لعاب و پخت", text: "لعاب‌کاری سنتی و پخت در کوره، رنگ و دوام نهایی اثر را می‌سازد." },
  { num: "۰۴", title: "بسته‌بندی و ارسال", text: "بسته‌بندی مخصوص کالای شکستنی، تا سالم به دستتان برسد." },
];

const values = [
  { icon: "🖐️", title: "اصالت", text: "هیچ محصولی تولید انبوه نیست؛ هرکدام امضای دست سازنده‌اش را دارد." },
  { icon: "🌾", title: "پایداری", text: "همکاری مستقیم با کارگاه‌های محلی، بدون واسطه‌های غیرضروری." },
  { icon: "❤️", title: "شفافیت", text: "قیمت منصفانه هم برای شما، هم برای هنرمند سازنده." },
];

useSeoMeta({
  title: "درباره ما | دست‌ساز",
  description: "آشنایی با داستان دست‌ساز و مسیر تولید محصولات صنایع دستی اصیل ایرانی",
});
</script>

<style scoped>
.hero-about { padding: 56px 0 24px; max-width: 760px; }
.lead { font-size: 17px; line-height: 2; color: var(--ink-soft); margin-top: 12px; }

.timeline { margin-top: 48px; display: flex; flex-direction: column; gap: 28px; max-width: 700px; }
.step { display: flex; gap: 20px; align-items: flex-start; }
.step-num { font-family: var(--font-display); font-size: 30px; color: var(--gold); min-width: 56px; }
.step h3 { margin: 0 0 6px; }
.step p { margin: 0; line-height: 1.8; }

.values { margin-top: 16px; }
.value-card { text-align: center; }
.value-ic { font-size: 30px; display: block; margin-bottom: 10px; }

.cta-band {
  margin: 64px auto 48px; text-align: center; max-width: 560px; padding: 40px 24px;
  background: var(--surface-2); border-radius: var(--radius); border: 1px solid var(--border);
}
.cta-band p { margin: 10px 0 20px; }
</style>
