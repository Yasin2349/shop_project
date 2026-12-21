export default defineNuxtPlugin((nuxtApp) => {
  let observer = null;

  if (import.meta.client && typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  nuxtApp.vueApp.directive("reveal", {
    // Server-side: just render the element normally (no extra props needed).
    getSSRProps() {
      return {};
    },
    // Client-side: add the reveal class and start observing for scroll-in.
    mounted(el, binding) {
      el.classList.add("reveal");
      const delay = binding.value || 0;
      if (delay) el.style.transitionDelay = `${delay}ms`;
      observer?.observe(el);
    },
    unmounted(el) {
      observer?.unobserve(el);
    },
  });
});
