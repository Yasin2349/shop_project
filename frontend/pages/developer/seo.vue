<template>
  <div>
    <h1>تنظیمات SEO سراسری سایت</h1>

    <div class="card" v-for="item in items" :key="item.key" style="margin-bottom:12px">
      <label>{{ labels[item.key] || item.key }}</label>
      <input v-model="item.value" />
      <button class="btn" style="margin-top:8px" @click="save(item)">ذخیره</button>
    </div>

    <div class="card">
      <h3>افزودن کلید SEO جدید</h3>
      <div class="grid cols-2">
        <input v-model="newKey" placeholder="کلید (مثلاً twitter_handle)" dir="ltr" />
        <input v-model="newValue" placeholder="مقدار" />
      </div>
      <button class="btn" style="margin-top:8px" @click="addNew">افزودن</button>
    </div>

    <div class="card" style="margin-top:20px">
      <h3>مرور سئوی محصولات و دسته‌بندی‌ها</h3>
      <table>
        <thead><tr><th>نوع</th><th>نام</th><th>عنوان سئو</th><th>توضیحات سئو</th></tr></thead>
        <tbody>
          <tr v-for="p in overview.products" :key="'p'+p.id">
            <td>محصول</td><td>{{ p.name }}</td><td>{{ p.metaTitle || "-" }}</td><td>{{ p.metaDescription || "-" }}</td>
          </tr>
          <tr v-for="c in overview.categories" :key="'c'+c.id">
            <td>دسته‌بندی</td><td>{{ c.name }}</td><td>{{ c.metaTitle || "-" }}</td><td>{{ c.metaDescription || "-" }}</td>
          </tr>
        </tbody>
      </table>
      <p class="hint">برای ویرایش عنوان/توضیحات سئوی هر محصول یا دسته‌بندی، به پنل مدیریت فروشگاه مراجعه کنید.</p>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: "developer", middleware: "developer" });
const { get, put } = useApi();

const items = ref([]);
const overview = ref({ products: [], categories: [] });
const newKey = ref("");
const newValue = ref("");

const labels = {
  site_title: "عنوان سایت",
  site_description: "توضیحات سایت (Meta Description)",
  og_image: "تصویر پیش‌فرض شبکه‌های اجتماعی (OG Image)",
  google_analytics_id: "کد Google Analytics",
  google_site_verification: "کد تایید Google Search Console",
};

async function load() {
  items.value = await get("/developer/seo");
  overview.value = await get("/developer/seo/overview");
}
onMounted(load);

async function save(item) {
  await put(`/developer/seo/${item.key}`, { value: item.value });
  alert("ذخیره شد");
}

async function addNew() {
  if (!newKey.value) return;
  await put(`/developer/seo/${newKey.value}`, { value: newValue.value });
  newKey.value = "";
  newValue.value = "";
  await load();
}
</script>

<style scoped>
label { display: block; margin-bottom: 6px; font-weight: 600; font-size: 14px; }
input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
.hint { color: #777; font-size: 13px; margin-top: 8px; }
</style>
