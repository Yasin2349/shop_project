<template>
  <span :class="{ expired: remaining <= 0 }">{{ display }}</span>
</template>

<script setup>
const props = defineProps({ expiresAt: { type: String, required: true } });
const emit = defineEmits(["expired"]);

const remaining = ref(0);
let timer;

function tick() {
  const diff = Math.max(0, Math.floor((new Date(props.expiresAt).getTime() - Date.now()) / 1000));
  remaining.value = diff;
  if (diff <= 0) {
    clearInterval(timer);
    emit("expired");
  }
}

const display = computed(() => {
  const m = Math.floor(remaining.value / 60).toString().padStart(2, "0");
  const s = (remaining.value % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
});

onMounted(() => {
  tick();
  timer = setInterval(tick, 1000);
});
onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
.expired { color: #c0392b; font-weight: 700; }
</style>
