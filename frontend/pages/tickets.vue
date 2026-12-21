<template>
  <div class="container page">
    <h1>پشتیبانی و تیکت‌ها</h1>

    <div class="tabs">
      <button :class="{ active: tab === 'new' }" @click="tab = 'new'">ارسال تیکت جدید</button>
      <button :class="{ active: tab === 'lookup' }" @click="tab = 'lookup'">پیگیری تیکت‌های من</button>
    </div>

    <!-- New ticket -->
    <form v-if="tab === 'new'" class="card form-card" @submit.prevent="createTicket">
      <label>نام و نام خانوادگی</label>
      <input v-model="newTicket.customerName" required />
      <label>شماره تماس</label>
      <input v-model="newTicket.customerPhone" dir="ltr" required />
      <label>موضوع</label>
      <input v-model="newTicket.subject" required />
      <label>متن پیام</label>
      <textarea v-model="newTicket.message" rows="4" required></textarea>
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn" :disabled="loading">{{ loading ? "در حال ارسال..." : "ارسال تیکت" }}</button>

      <div v-if="created" class="success-note">
        تیکت شما با شماره <strong dir="ltr">{{ created.ticketNumber }}</strong> ثبت شد. این شماره را نزد خود نگه دارید.
      </div>
    </form>

    <!-- Lookup -->
    <div v-if="tab === 'lookup'">
      <form class="card form-card" @submit.prevent="lookup">
        <label>شماره تماسی که تیکت با آن ثبت شده</label>
        <input v-model="lookupPhone" dir="ltr" required />
        <button class="btn" :disabled="loadingList">{{ loadingList ? "در حال جستجو..." : "نمایش تیکت‌ها" }}</button>
      </form>

      <div v-if="tickets.length" class="ticket-list">
        <div class="card ticket-row" v-for="t in tickets" :key="t.id" @click="openTicket(t)">
          <div>
            <strong>{{ t.subject }}</strong>
            <p class="muted" dir="ltr">{{ t.ticketNumber }}</p>
          </div>
          <span class="status" :class="t.status">{{ statusLabel[t.status] }}</span>
        </div>
      </div>
      <p v-else-if="searched" class="hint">تیکتی با این شماره تماس یافت نشد.</p>

      <!-- Thread modal -->
      <div v-if="activeTicket" class="thread card">
        <div class="thread-head">
          <h3>{{ activeTicket.subject }}</h3>
          <button class="btn secondary" @click="activeTicket = null">بستن</button>
        </div>
        <div class="messages">
          <div v-for="m in activeTicket.messages" :key="m.id" class="msg" :class="m.sender">
            <p>{{ m.message }}</p>
            <span class="muted">{{ m.sender === "admin" ? "پشتیبانی" : "شما" }}</span>
          </div>
        </div>
        <form @submit.prevent="reply" class="reply-row">
          <input v-model="replyText" placeholder="پاسخ خود را بنویسید..." />
          <button class="btn">ارسال</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
const { get, post } = useApi();
const tab = ref("new");

const newTicket = ref({ customerName: "", customerPhone: "", subject: "", message: "" });
const loading = ref(false);
const error = ref("");
const created = ref(null);

async function createTicket() {
  loading.value = true;
  error.value = "";
  try {
    created.value = await post("/tickets", newTicket.value);
    newTicket.value = { customerName: "", customerPhone: "", subject: "", message: "" };
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

const lookupPhone = ref("");
const tickets = ref([]);
const searched = ref(false);
const loadingList = ref(false);
const activeTicket = ref(null);
const replyText = ref("");

const statusLabel = { open: "در انتظار پاسخ", answered: "پاسخ داده شد", closed: "بسته شده" };

async function lookup() {
  loadingList.value = true;
  searched.value = true;
  try {
    tickets.value = await get("/tickets", { phone: lookupPhone.value });
  } finally {
    loadingList.value = false;
  }
}

async function openTicket(t) {
  activeTicket.value = await get(`/tickets/${t.ticketNumber}`, { phone: lookupPhone.value });
}

async function reply() {
  if (!replyText.value.trim()) return;
  await post(`/tickets/${activeTicket.value.ticketNumber}/messages`, { phone: lookupPhone.value, message: replyText.value });
  replyText.value = "";
  activeTicket.value = await get(`/tickets/${activeTicket.value.ticketNumber}`, { phone: lookupPhone.value });
}

useSeoMeta({ title: "پشتیبانی و تیکت‌ها" });
</script>

<style scoped>
.page { padding-top: 24px; max-width: 640px; }
.tabs { display: flex; gap: 8px; margin: 16px 0 20px; }
.tabs button { flex: 1; padding: 10px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); font-weight: 700; color: var(--ink-soft); }
.tabs button.active { background: var(--clay); color: #fff; border-color: var(--clay); }

.form-card label { display: block; margin: 10px 0 4px; font-size: 14px; }
.form-card input, .form-card textarea { width: 100%; padding: 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); color: var(--ink); }
.success-note { margin-top: 12px; padding: 12px; background: var(--surface-2); border-radius: 10px; font-size: 14px; }

.ticket-list { margin-top: 16px; display: flex; flex-direction: column; gap: 10px; }
.ticket-row { display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
.status { font-size: 12px; padding: 4px 10px; border-radius: 999px; background: var(--bg-alt); }
.status.answered { background: #e3f3ea; color: #1f7a53; }
.status.closed { background: #f0f0f0; color: #888; }

.thread { margin-top: 20px; }
.thread-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.messages { display: flex; flex-direction: column; gap: 10px; max-height: 320px; overflow-y: auto; margin-bottom: 12px; }
.msg { padding: 10px 12px; border-radius: 10px; max-width: 80%; }
.msg.customer { background: var(--bg-alt); align-self: flex-end; }
.msg.admin { background: var(--surface-2); align-self: flex-start; border: 1px solid var(--border); }
.msg p { margin: 0 0 4px; font-size: 14px; }
.msg span { font-size: 11px; }
.reply-row { display: flex; gap: 8px; }
.reply-row input { flex: 1; padding: 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--ink); }
</style>
