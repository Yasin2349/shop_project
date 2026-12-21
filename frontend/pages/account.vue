<template>
  <div class="container page">
    <h1>حساب من</h1>
    <p class="hint">این فروشگاه نیازی به ثبت‌نام ندارد؛ سفارش‌های خود را با شماره تماسی که در زمان خرید وارد کردید پیگیری کنید.</p>

    <form class="card form-card" @submit.prevent="lookup">
      <label>شماره تماس</label>
      <input v-model="phone" dir="ltr" required placeholder="مثلاً 09xxxxxxxxx" />
      <button class="btn" :disabled="loading">{{ loading ? "در حال جستجو..." : "مشاهده سفارش‌ها" }}</button>
    </form>

    <div v-if="orders.length" class="order-list">
      <div class="card order-row" v-for="o in orders" :key="o.id">
        <div class="order-head">
          <strong dir="ltr">{{ o.orderNumber }}</strong>
          <span class="status" :class="o.status">{{ statusLabel[o.status] }}</span>
        </div>
        <p class="muted">{{ new Date(o.createdAt).toLocaleDateString("fa-IR") }} — {{ formatPrice(o.totalAmount) }} تومان</p>
        <ul class="items">
          <li v-for="it in o.items" :key="it.id">{{ it.name }} × {{ it.quantity }}</li>
        </ul>
      </div>
    </div>
    <p v-else-if="searched" class="hint">سفارشی با این شماره تماس یافت نشد.</p>
  </div>
</template>

<script setup>
const { get } = useApi();
const phone = ref("");
const orders = ref([]);
const loading = ref(false);
const searched = ref(false);

const statusLabel = { pending: "در انتظار پرداخت", confirmed: "پرداخت تایید شد", shipped: "ارسال شد", cancelled: "لغو شده" };

async function lookup() {
  loading.value = true;
  searched.value = true;
  try {
    orders.value = await get("/orders/by-phone", { phone: phone.value });
  } finally {
    loading.value = false;
  }
}

function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}

useSeoMeta({ title: "حساب من — پیگیری سفارش" });
</script>

<style scoped>
.page { padding-top: 24px; max-width: 640px; }
.form-card label { display: block; margin: 10px 0 4px; font-size: 14px; }
.form-card input { width: 100%; padding: 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); color: var(--ink); }
.order-list { margin-top: 20px; display: flex; flex-direction: column; gap: 12px; }
.order-head { display: flex; justify-content: space-between; align-items: center; }
.status { font-size: 12px; padding: 4px 10px; border-radius: 999px; background: var(--bg-alt); }
.status.confirmed, .status.shipped { background: #e3f3ea; color: #1f7a53; }
.status.cancelled { background: #fdecea; color: #c0392b; }
.items { margin: 8px 0 0; padding-inline-start: 18px; font-size: 13px; color: var(--ink-soft); }
</style>
