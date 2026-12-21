<template>
  <div>
    <h1>داشبورد فنی</h1>
    <p class="hint">از این پنل می‌توانید تنظیمات سئو و فنی سایت را مدیریت کنید.</p>
    <div class="grid cols-2">
      <NuxtLink to="/developer/seo" class="card link-card">
        <h3>تنظیمات SEO</h3>
        <p>عنوان، توضیحات، تصویر شبکه اجتماعی، کد گوگل آنالیتیکس و...</p>
      </NuxtLink>
      <NuxtLink to="/developer/technical" class="card link-card">
        <h3>تنظیمات فنی</h3>
        <p>حالت تعمیر و نگهداری، اسکریپت‌های سفارشی و تنظیمات پیشرفته</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: "developer", middleware: "developer" });
</script>

<style scoped>
.hint { color: #777; }
.link-card h3 { margin-top: 0; color: #1f7a53; }
</style>
