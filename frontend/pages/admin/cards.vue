<template>
  <div>
    <h1>کارت بانکی</h1>
    <p class="hint">کارت فعال، همان شماره کارتی است که هنگام ثبت سفارش به مشتری نمایش داده می‌شود.</p>

    <form class="card form-row" @submit.prevent="addCard">
      <div class="grid cols-2">
        <div><label>شماره کارت</label><input v-model="form.cardNumber" dir="ltr" required placeholder="6037XXXXXXXXXXXX" /></div>
        <div><label>نام صاحب کارت</label><input v-model="form.holderName" required /></div>
      </div>
      <label class="chk"><input type="checkbox" v-model="form.isActive" /> بلافاصله فعال شود</label>
      <button class="btn" style="margin-top:12px">افزودن کارت</button>
    </form>

    <table style="margin-top:20px">
      <thead><tr><th>شماره کارت</th><th>صاحب کارت</th><th>وضعیت</th><th>عملیات</th></tr></thead>
      <tbody>
        <tr v-for="c in cards" :key="c.id">
          <td dir="ltr">{{ c.cardNumber }}</td>
          <td>{{ c.holderName }}</td>
          <td>{{ c.isActive ? "فعال ✅" : "غیرفعال" }}</td>
          <td>
            <button v-if="!c.isActive" class="btn secondary" @click="activate(c.id)">فعال‌سازی</button>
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

const cards = ref([]);
const form = ref({ cardNumber: "", holderName: "", isActive: false });

async function load() {
  cards.value = await get("/admin/cards");
}
onMounted(load);

async function addCard() {
  await post("/admin/cards", form.value);
  form.value = { cardNumber: "", holderName: "", isActive: false };
  await load();
}
async function activate(id) {
  await put(`/admin/cards/${id}/activate`);
  await load();
}
async function remove(id) {
  if (!confirm("این کارت حذف شود؟")) return;
  await del(`/admin/cards/${id}`);
  await load();
}
</script>

<style scoped>
.hint { color: #777; font-size: 14px; }
.form-row label { display: block; margin: 8px 0 4px; font-size: 13px; }
.form-row input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
.chk { display: flex; align-items: center; gap: 6px; margin-top: 12px; }
td .btn { margin-inline-end: 6px; padding: 6px 10px; font-size: 12px; }
</style>
