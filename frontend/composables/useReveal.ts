export function useReveal() {
  const target = ref<HTMLElement | null>(null);

  onMounted(() => {
    if (!import.meta.client || !target.value) return;
    const el = target.value;
    el.classList.add("reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("in-view");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
  });

  return { target };
}
