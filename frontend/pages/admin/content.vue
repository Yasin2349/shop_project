<template>
  <div>
    <h1>متن‌های سایت</h1>
    <p class="hint">این متن‌ها مستقیماً در صفحات فروشگاه نمایش داده می‌شوند.</p>

    <div class="card" v-for="item in items" :key="item.key" style="margin-bottom:12px">
      <label>{{ labels[item.key] || item.key }}</label>
      <textarea v-model="item.value" rows="2"></textarea>
      <button class="btn" style="margin-top:8px" @click="save(item)">ذخیره</button>
    </div>

    <div class="card">
      <h3>افزودن کلید جدید</h3>
      <div class="grid cols-2">
        <input v-model="newKey" placeholder="کلید (مثلاً about_page_text)" dir="ltr" />
        <input v-model="newValue" placeholder="مقدار متن" />
      </div>
      <button class="btn" style="margin-top:8px" @click="addNew">افزودن</button>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: "admin", middleware: "admin" });
const { get, put } = useApi();

const items = ref([]);
const newKey = ref("");
const newValue = ref("");

const labels = {
  home_hero_title: "عنوان اصلی صفحه خانه",
  home_hero_subtitle: "زیرعنوان صفحه خانه",
  footer_about: "متن درباره ما در فوتر",
  checkout_instructions: "راهنمای پرداخت در صفحه تسویه حساب",
};

async function load() {
  items.value = await get("/admin/content");
}
onMounted(load);

async function save(item) {
  await put(`/admin/content/${item.key}`, { value: item.value });
  alert("ذخیره شد");
}

async function addNew() {
  if (!newKey.value) return;
  await put(`/admin/content/${newKey.value}`, { value: newValue.value });
  newKey.value = "";
  newValue.value = "";
  await load();
}
</script>

<style scoped>
.hint { color: #777; font-size: 14px; }
label { display: block; margin-bottom: 6px; font-weight: 600; font-size: 14px; }
textarea, input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
</style>
