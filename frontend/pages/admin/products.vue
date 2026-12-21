<template>
  <div>
    <h1>محصولات</h1>

    <form class="card form-row" @submit.prevent="save">
      <h3>{{ editingId ? "ویرایش محصول" : "افزودن محصول جدید" }}</h3>
      <div class="grid cols-2">
        <div><label>نام محصول</label><input v-model="form.name" required /></div>
        <div><label>دسته‌بندی</label>
          <select v-model="form.categoryId">
            <option :value="null">بدون دسته‌بندی</option>
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
        <div><label>قیمت (تومان)</label><input v-model.number="form.price" type="number" required /></div>
        <div><label>موجودی</label><input v-model.number="form.stock" type="number" /></div>
        <div><label>آدرس تصویر</label><input v-model="imageUrl" placeholder="/images/example.jpg" /></div>
        <div><label>وضعیت</label>
          <label class="chk"><input type="checkbox" v-model="form.isFeatured" /> محصول ویژه</label>
        </div>
      </div>
      <label>توضیحات</label>
      <textarea v-model="form.description" rows="3"></textarea>
      <div class="grid cols-2">
        <div><label>عنوان سئو (Meta Title)</label><input v-model="form.metaTitle" /></div>
        <div><label>توضیحات سئو (Meta Description)</label><input v-model="form.metaDescription" /></div>
      </div>
      <button class="btn" style="margin-top:12px">{{ editingId ? "ذخیره تغییرات" : "افزودن محصول" }}</button>
      <button v-if="editingId" type="button" class="btn secondary" style="margin-inline-start:8px" @click="resetForm">انصراف</button>
    </form>

    <table style="margin-top:20px">
      <thead><tr><th>نام</th><th>قیمت</th><th>موجودی</th><th>دسته‌بندی</th><th>عملیات</th></tr></thead>
      <tbody>
        <tr v-for="p in products" :key="p.id">
          <td>{{ p.name }}</td>
          <td>{{ formatPrice(p.price) }}</td>
          <td>{{ p.stock }}</td>
          <td>{{ p.category?.name || "-" }}</td>
          <td>
            <button class="btn secondary" @click="edit(p)">ویرایش</button>
            <button class="btn danger" @click="remove(p.id)">حذف</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
definePageMeta({ layout: "admin", middleware: "admin" });
const { get, post, put, del } = useApi();

const products = ref([]);
const categories = ref([]);
const editingId = ref(null);
const imageUrl = ref("");
const form = ref(emptyForm());

function emptyForm() {
  return { name: "", categoryId: null, price: 0, stock: 0, description: "", isFeatured: false, metaTitle: "", metaDescription: "" };
}

async function loadAll() {
  const [prodRes, catRes] = await Promise.all([get("/products", { limit: 100 }), get("/categories")]);
  products.value = prodRes.items;
  categories.value = catRes;
}
onMounted(loadAll);

function edit(p) {
  editingId.value = p.id;
  form.value = {
    name: p.name, categoryId: p.categoryId, price: p.price, stock: p.stock,
    description: p.description, isFeatured: p.isFeatured, metaTitle: p.metaTitle, metaDescription: p.metaDescription,
  };
  imageUrl.value = (p.images && p.images[0]) || "";
}

function resetForm() {
  editingId.value = null;
  form.value = emptyForm();
  imageUrl.value = "";
}

async function save() {
  const payload = { ...form.value, images: imageUrl.value ? [imageUrl.value] : [] };
  if (editingId.value) await put(`/products/${editingId.value}`, payload);
  else await post("/products", payload);
  resetForm();
  await loadAll();
}

async function remove(id) {
  if (!confirm("محصول حذف شود؟")) return;
  await del(`/products/${id}`);
  await loadAll();
}

function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}
</script>

<style scoped>
.form-row label { display: block; margin: 8px 0 4px; font-size: 13px; }
.form-row input, .form-row select, .form-row textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
.chk { display: flex; align-items: center; gap: 6px; margin-top: 24px; }
td .btn { margin-inline-end: 6px; padding: 6px 10px; font-size: 12px; }
</style>
