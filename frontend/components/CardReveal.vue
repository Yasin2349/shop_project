<template>
  <div class="card-wrap">
    <div v-if="!expired" class="bank-card">
      <div class="chip"></div>
      <div class="number" dir="ltr">{{ formattedNumber }}</div>
      <div class="holder">{{ card.holderName }}</div>
      <button class="copy-btn" @click="copy">{{ copied ? "کپی شد ✓" : "کپی شماره کارت" }}</button>
    </div>
    <div v-else class="expired-box">
      زمان مشاهده شماره کارت به پایان رسید. برای دریافت مجدد با پشتیبانی تماس بگیرید یا سفارش را دوباره پیگیری کنید.
    </div>

    <p v-if="!expired" class="timer-line">
      زمان باقی‌مانده برای مشاهده شماره کارت: <Countdown :expires-at="card.expiresAt" @expired="expired = true" />
    </p>
  </div>
</template>

<script setup>
const props = defineProps({ card: { type: Object, required: true } });
const expired = ref(new Date(props.card.expiresAt).getTime() < Date.now());
const copied = ref(false);

const formattedNumber = computed(() => (props.card.cardNumber || "").replace(/(.{4})/g, "$1 ").trim());

async function copy() {
  try {
    await navigator.clipboard.writeText((props.card.cardNumber || "").replace(/[^0-9]/g, ""));
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch (e) {
    // fallback silently ignored
  }
}
</script>

<style scoped>
.bank-card {
  background: linear-gradient(135deg, var(--clay), var(--clay-strong));
  color: #fff; border-radius: 20px; padding: 26px; max-width: 380px; position: relative;
  box-shadow: var(--shadow-lift);
}
.chip { width: 40px; height: 28px; background: var(--gold); border-radius: 6px; margin-bottom: 24px; }
.number { font-size: 22px; letter-spacing: 2px; margin-bottom: 16px; }
.holder { font-size: 14px; opacity: .9; margin-bottom: 16px; }
.copy-btn { background: #fff; color: var(--clay-strong); border: none; padding: 8px 14px; border-radius: 8px; font-weight: 700; }
.timer-line { margin-top: 12px; font-size: 14px; }
.expired-box { background: #fdecea; color: #c0392b; padding: 16px; border-radius: 10px; }
</style>
