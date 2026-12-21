<template>
  <div>
    <h1>تیکت‌های پشتیبانی</h1>

    <div class="layout">
      <table>
        <thead><tr><th>موضوع</th><th>مشتری</th><th>وضعیت</th><th></th></tr></thead>
        <tbody>
          <tr v-for="t in tickets" :key="t.id" @click="open(t.id)" class="row">
            <td>{{ t.subject }}</td>
            <td>{{ t.customerName }} - {{ t.customerPhone }}</td>
            <td>{{ statusLabel[t.status] }}</td>
            <td><button class="btn secondary">مشاهده</button></td>
          </tr>
        </tbody>
      </table>

      <div v-if="active" class="card thread">
        <div class="thread-head">
          <h3>{{ active.subject }}</h3>
          <div>
            <button class="btn secondary" @click="close(active.id)">بستن تیکت</button>
          </div>
        </div>
        <p class="muted">{{ active.customerName }} — {{ active.customerPhone }}</p>
        <div class="messages">
          <div v-for="m in active.messages" :key="m.id" class="msg" :class="m.sender">
            <p>{{ m.message }}</p>
            <span class="muted">{{ m.sender === "admin" ? "پشتیبانی" : "مشتری" }}</span>
          </div>
        </div>
        <form @submit.prevent="reply" class="reply-row">
          <input v-model="replyText" placeholder="پاسخ خود را بنویسید..." />
          <button class="btn">ارسال پاسخ</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: "admin", middleware: "admin" });
const { get, post, put } = useApi();

const tickets = ref([]);
const active = ref(null);
const replyText = ref("");

const statusLabel = { open: "در انتظار پاسخ", answered: "پاسخ داده شد", closed: "بسته شده" };

async function load() {
  tickets.value = await get("/tickets/admin/all");
}
onMounted(load);

async function open(id) {
  active.value = await get(`/tickets/admin/${id}`);
}

async function reply() {
  if (!replyText.value.trim()) return;
  await post(`/tickets/admin/${active.value.id}/reply`, { message: replyText.value });
  replyText.value = "";
  active.value = await get(`/tickets/admin/${active.value.id}`);
  await load();
}

async function close(id) {
  await put(`/tickets/admin/${id}/close`);
  active.value = await get(`/tickets/admin/${id}`);
  await load();
}
</script>

<style scoped>
.layout { display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px; align-items: start; }
.row { cursor: pointer; }
.thread-head { display: flex; justify-content: space-between; align-items: center; }
.messages { display: flex; flex-direction: column; gap: 10px; max-height: 320px; overflow-y: auto; margin: 12px 0; }
.msg { padding: 10px 12px; border-radius: 10px; max-width: 85%; background: var(--bg-alt); }
.msg.admin { background: var(--surface-2); border: 1px solid var(--border); align-self: flex-end; }
.msg p { margin: 0 0 4px; font-size: 14px; }
.msg span { font-size: 11px; color: var(--ink-soft); }
.reply-row { display: flex; gap: 8px; }
.reply-row input { flex: 1; padding: 9px; border-radius: 8px; border: 1px solid var(--border); }
@media (max-width: 900px) { .layout { grid-template-columns: 1fr; } }
</style>
