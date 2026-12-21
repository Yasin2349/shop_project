<template>
  <div class="container page">
    <h1>ثبت سفارش</h1>

    <div v-if="!result" class="checkout-grid">
      <form class="card form-card" @submit.prevent="submitOrder">
        <label>نام و نام خانوادگی</label>
        <input v-model="form.customerName" required />

        <label>شماره تماس</label>
        <input v-model="form.customerPhone" required dir="ltr" />

        <label>آدرس کامل</label>
        <textarea v-model="form.customerAddress" required rows="3"></textarea>

        <label>توضیحات (اختیاری)</label>
        <textarea v-model="form.customerNote" rows="2"></textarea>

        <p v-if="error" class="error">{{ error }}</p>
        <button class="btn" :disabled="loading" style="width:100%;margin-top:12px">
          {{ loading ? "در حال ثبت..." : "ثبت سفارش" }}
        </button>
      </form>

      <div class="card summary">
        <h3>خلاصه سفارش</h3>
        <div v-for="item in cart.items" :key="item.productId" class="summary-row">
          <span>{{ item.name }} × {{ item.quantity }}</span>
          <span>{{ formatPrice(item.price * item.quantity) }} تومان</span>
        </div>
        <div class="summary-row total"><strong>مجموع</strong><strong>{{ formatPrice(cart.totalPrice) }} تومان</strong></div>
        <p class="hint">{{ content.checkout_instructions }}</p>
      </div>
    </div>

    <div v-else class="card success-box">
      <span class="success-ic">✅</span>
      <h2>سفارش شما ثبت شد</h2>
      <p>شماره سفارش: <strong dir="ltr">{{ result.orderNumber }}</strong></p>
      <p>مبلغ قابل پرداخت: <strong>{{ formatPrice(result.totalAmount) }} تومان</strong></p>
      <p class="hint">{{ content.checkout_instructions }}</p>
      <div class="reveal-card">
        <CardReveal :card="result.card" />
      </div>
    </div>
  </div>
</template>

<script setup>
const cart = useCartStore();
onMounted(() => cart.load());

const { get, post } = useApi();
const { data: contentData } = await useAsyncData("checkout-content", () => get("/public/content"));
const content = computed(() => contentData.value || {});

const form = ref({ customerName: "", customerPhone: "", customerAddress: "", customerNote: "" });
const loading = ref(false);
const error = ref("");
const result = ref(null);

async function submitOrder() {
  if (!cart.items.length) {
    error.value = "سبد خرید شما خالی است";
    return;
  }
  loading.value = true;
  error.value = "";
  try {
    const res = await post("/orders", {
      ...form.value,
      items: cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
    });
    result.value = res;
    cart.clear();
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}

useSeoMeta({ title: "ثبت سفارش" });
</script>

<style scoped>
.page { padding-top: 24px; }
.checkout-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px; }
.form-card label { display: block; margin: 10px 0 4px; font-size: 14px; }
.form-card input, .form-card textarea { width: 100%; padding: 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); color: var(--ink); }
.summary-row { display: flex; justify-content: space-between; margin: 8px 0; font-size: 14px; color: var(--ink-soft); }
.summary-row.total { color: var(--ink); font-size: 16px; border-top: 1px solid var(--border); padding-top: 12px; margin-top: 12px; }
.hint { margin-top: 12px; }
.success-box { text-align: center; padding: 40px 24px; }
.success-ic { font-size: 40px; }
.reveal-card { display: flex; justify-content: center; margin-top: 20px; }
@media (max-width: 800px) { .checkout-grid { grid-template-columns: 1fr; } }
</style>
