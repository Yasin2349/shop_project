<template>
  <div class="login-wrap">
    <form class="card login-card" @submit.prevent="login">
      <h2>ورود پنل فنی / برنامه‌نویس</h2>
      <label>ایمیل</label>
      <input v-model="email" type="email" required dir="ltr" />
      <label>رمز عبور</label>
      <input v-model="password" type="password" required dir="ltr" />
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn" style="width:100%;margin-top:12px" :disabled="loading">{{ loading ? "..." : "ورود" }}</button>
    </form>
  </div>
</template>

<script setup>
definePageMeta({ layout: false });
const { post } = useApi();
const auth = useAuthStore();

const email = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);

async function login() {
  loading.value = true;
  error.value = "";
  try {
    const res = await post("/auth/login", { email: email.value, password: password.value });
    if (res.user.role !== "developer") {
      error.value = "این حساب دسترسی پنل فنی را ندارد";
      return;
    }
    auth.setSession(res.token, res.user);
    navigateTo("/developer");
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.login-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f3f4f6; }
.login-card { width: 340px; }
.login-card label { display: block; margin: 10px 0 4px; font-size: 14px; }
.login-card input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 6px; }
.error { color: #c0392b; margin-top: 8px; }
</style>
