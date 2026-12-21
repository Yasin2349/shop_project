<template>
  <div>
    <h1>دسته‌بندی‌ها</h1>

    <form class="card form-row" @submit.prevent="save">
      <h3>{{ editingId ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی جدید" }}</h3>
      <div class="grid cols-2">
        <div><label>نام دسته‌بندی</label><input v-model="form.name" required /></div>
        <div><label>ترتیب نمایش</label><input v-model.number="form.sortOrder" type="number" /></div>
      </div>
      <label>توضیحات</label>
      <textarea v-model="form.description" rows="2"></textarea>
      <div class="grid cols-2">
        <div><label>عنوان سئو</label><input v-model="form.metaTitle" /></div>
        <div><label>توضیحات سئو</label><input v-model="form.metaDescription" /></div>
      </div>
      <button class="btn" style="margin-top:12px">{{ editingId ? "ذخیره تغییرات" : "افزودن" }}</button>
      <button v-if="editingId" type="button" class="btn secondary" style="margin-inline-start:8px" @click="resetForm">انصراف</button>
    </form>

    <table style="margin-top:20px">
      <thead><tr><th>نام</th><th>اسلاگ</th><th>عملیات</th></tr></thead>
      <tbody>
        <tr v-for="c in categories" :key="c.id">
          <td>{{ c.name }}</td>
          <td dir="ltr">{{ c.slug }}</td>
          <td>
            <button class="btn secondary" @click="edit(c)">ویرایش</button>
            <button class="btn danger" @click="remove(c.id)">حذف</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
definePageMeta({ layout: "admin", middleware: "admin" });
const { get, post, put, del } = useApi();

const categories = ref([]);
const editingId = ref(null);
const form = ref(emptyForm());

function emptyForm() {
  return { name: "", description: "", sortOrder: 0, metaTitle: "", metaDescription: "" };
}

async function load() {
  categories.value = await get("/categories");
}
onMounted(load);

function edit(c) {
  editingId.value = c.id;
  form.value = { name: c.name, description: c.description, sortOrder: c.sortOrder, metaTitle: c.metaTitle, metaDescription: c.metaDescription };
}
function resetForm() {
  editingId.value = null;
  form.value = emptyForm();
}
async function save() {
  if (editingId.value) await put(`/categories/${editingId.value}`, form.value);
  else await post("/categories", form.value);
  resetForm();
  await load();
}
async function remove(id) {
  if (!confirm("دسته‌بندی حذف شود؟")) return;
  await del(`/categories/${id}`);
  await load();
}
</script>

<style scoped>
.form-row label { display: block; margin: 8px 0 4px; font-size: 13px; }
.form-row input, .form-row textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
td .btn { margin-inline-end: 6px; padding: 6px 10px; font-size: 12px; }
</style>
