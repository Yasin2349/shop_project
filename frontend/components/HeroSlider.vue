<template>
  <div class="hero-slider" @mouseenter="pause" @mouseleave="resume">
    <div class="slides" :style="{ transform: `translateX(${index * 100}%)` }">
      <div class="slide" v-for="(s, i) in slides" :key="i" :style="{ backgroundImage: `linear-gradient(120deg, rgba(20,15,12,.55), rgba(20,15,12,.15)), url(${s.image})` }">
        <div class="slide-content">
          <p class="eyebrow" style="color:#f3ead9">{{ s.eyebrow }}</p>
          <h1>{{ s.title }}</h1>
          <p class="subtitle">{{ s.subtitle }}</p>
          <NuxtLink :to="s.href" class="btn">{{ s.cta }}</NuxtLink>
        </div>
      </div>
    </div>

    <button class="arrow prev" @click="prev" aria-label="اسلاید قبلی">‹</button>
    <button class="arrow next" @click="next" aria-label="اسلاید بعدی">›</button>

    <div class="dots">
      <button
        v-for="(s, i) in slides"
        :key="'dot' + i"
        class="dot"
        :class="{ active: i === index }"
        @click="go(i)"
        :aria-label="`اسلاید ${i + 1}`"
      ></button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  slides: { type: Array, required: true },
  interval: { type: Number, default: 5500 },
});

const index = ref(0);
let timer = null;

function next() { index.value = (index.value + 1) % props.slides.length; }
function prev() { index.value = (index.value - 1 + props.slides.length) % props.slides.length; }
function go(i) { index.value = i; }

function start() {
  stop();
  timer = setInterval(next, props.interval);
}
function stop() { if (timer) clearInterval(timer); }
function pause() { stop(); }
function resume() { start(); }

onMounted(start);
onUnmounted(stop);
</script>

<style scoped>
.hero-slider {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  height: clamp(340px, 60vh, 560px);
  box-shadow: var(--shadow-lift);
}
.slides { display: flex; height: 100%; transition: transform .7s cubic-bezier(.65,0,.35,1); }
.slide {
  min-width: 100%; height: 100%; background-size: cover; background-position: center;
  display: flex; align-items: flex-end;
}
.slide-content { padding: clamp(24px, 5vw, 56px); color: #fff; max-width: 620px; }
.slide-content h1 { color: #fff; margin: 8px 0 12px; }
.subtitle { font-size: 16px; opacity: .92; margin-bottom: 20px; line-height: 1.8; }

.arrow {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 42px; height: 42px; border-radius: 50%; border: none;
  background: rgba(255,255,255,.18); color: #fff; font-size: 22px;
  backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center;
  transition: background .2s ease;
}
.arrow:hover { background: rgba(255,255,255,.32); }
.prev { right: 18px; }
.next { left: 18px; }

.dots { position: absolute; bottom: 18px; right: 50%; transform: translateX(50%); display: flex; gap: 8px; }
.dot { width: 8px; height: 8px; border-radius: 50%; border: none; background: rgba(255,255,255,.5); }
.dot.active { background: #fff; width: 22px; border-radius: 6px; transition: width .3s ease; }

@media (max-width: 600px) {
  .hero-slider { border-radius: 18px; }
  .arrow { display: none; }
}
</style>
