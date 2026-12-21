<template>
  <div>
    <h1>سفارش‌ها</h1>
    <table>
      <thead>
        <tr><th>شماره سفارش</th><th>مشتری</th><th>مبلغ</th><th>وضعیت</th><th>تاریخ</th><th>عملیات</th></tr>
      </thead>
      <tbody>
        <tr v-for="o in orders" :key="o.id">
          <td dir="ltr">{{ o.orderNumber }}</td>
          <td>{{ o.customerName }} - {{ o.customerPhone }}</td>
          <td>{{ formatPrice(o.totalAmount) }}</td>
          <td>
            <select v-model="o.status" @change="updateStatus(o)">
              <option value="pending">در انتظار پرداخت</option>
              <option value="confirmed">پرداخت تایید شد</option>
              <option value="shipped">ارسال شد</option>
              <option value="cancelled">لغو شده</option>
            </select>
          </td>
          <td>{{ new Date(o.createdAt).toLocaleDateString("fa-IR") }}</td>
          <td>
            <button class="btn secondary" @click="extend(o)">تمدید دسترسی کارت</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
definePageMeta({ layout: "admin", middleware: "admin" });
const { get, put, post } = useApi();
const orders = ref([]);

async function load() {
  orders.value = await get("/orders");
}
onMounted(load);

async function updateStatus(o) {
  await put(`/orders/admin/${o.id}`, { status: o.status });
}
async function extend(o) {
  await post(`/orders/admin/${o.id}/extend-card`, { minutes: 15 });
  alert("زمان دسترسی به شماره کارت برای این سفارش ۱۵ دقیقه تمدید شد.");
}
function formatPrice(n) {
  return new Intl.NumberFormat("fa-IR").format(n || 0);
}
</script>
