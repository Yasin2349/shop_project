<template>
  <div>
    <h1>تنظیمات فنی</h1>
    <p class="hint">این بخش برای تنظیمات سطح پایین سایت است که فقط تیم فنی باید آن را تغییر دهد.</p>

    <div class="card" v-for="item in items" :key="item.key" style="margin-bottom:12px">
      <label>{{ item.key }}</label>
      <input v-model="item.value" dir="ltr" />
      <button class="btn" style="margin-top:8px" @click="save(item)">ذخیره</button>
    </div>

    <div class="card">
      <h3>افزودن تنظیم فنی جدید</h3>
      <div class="grid cols-2">
        <input v-model="newKey" placeholder="کلید (مثلاً maintenance_mode)" dir="ltr" />
        <input v-model="newValue" placeholder="مقدار" dir="ltr" />
      </div>
      <button class="btn" style="margin-top:8px" @click="addNew">افزودن</button>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: "developer", middleware: "developer" });
const { get, put } = useApi();

const items = ref([]);
const newKey = ref("");
const newValue = ref("");

async function load() {
  items.value = await get("/developer/technical");
}
onMounted(load);

async function save(item) {
  await put(`/developer/technical/${item.key}`, { value: item.value });
  alert("ذخیره شد");
}

async function addNew() {
  if (!newKey.value) return;
  await put(`/developer/technical/${newKey.value}`, { value: newValue.value });
  newKey.value = "";
  newValue.value = "";
  await load();
}
</script>

<style scoped>
.hint { color: #777; font-size: 14px; }
label { display: block; margin-bottom: 6px; font-weight: 600; font-size: 14px; }
input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
</style>
