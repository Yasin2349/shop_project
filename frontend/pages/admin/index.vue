<template>
  <div>
    <h1>داشبورد</h1>
    <div class="grid cols-4" v-if="stats">
      <div class="card stat"><span>تعداد محصولات</span><strong>{{ stats.productCount }}</strong></div>
      <div class="card stat"><span>تعداد سفارش‌ها</span><strong>{{ stats.orderCount }}</strong></div>
      <div class="card stat"><span>سفارش‌های در انتظار</span><strong>{{ stats.pendingOrders }}</strong></div>
      <div class="card stat"><span>مجموع فروش (تومان)</span><strong>{{ formatPrice(stats.revenue) }}</strong></div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: "admin", middleware: "admin" });
const { get } = useApi();
const stats = ref(null);
onMounted(async () => {
  stats.value = await get("/admin/dashboard");
});
function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}
</script>

<style scoped>
.stat { text-align: center; }
.stat span { display: block; color: #777; font-size: 13px; margin-bottom: 8px; }
.stat strong { font-size: 22px; color: #1f7a53; }
</style>
