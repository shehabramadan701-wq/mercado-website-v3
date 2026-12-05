/**
 * الـ scroll طبيعي بتاع المتصفح (من غير مكتبات) — أي مكان عايز ينزل لسكشن
 * يستخدم scrollToSection('id').
 */
export function scrollToSection(id: string) {
  if (id === 'top') {
    scrollToTop();
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/** بيقفل الـ scroll (وقت الـ Preloader / المنيو / الـ Modal) */
export function setScrollLock(value: boolean) {
  document.documentElement.classList.toggle('scroll-locked', value);
}

/**
 * يطلع لأول الصفحة بحركة ناعمة من أي مكان (حتى من آخر الصفحة).
 * الحركة مكتوبة بإيدينا بدل behavior: 'smooth' علشان تشتغل بنفس الشكل في كل المتصفحات.
 */
let topAnimation = 0;
export function scrollToTop() {
  cancelAnimationFrame(topAnimation);
  const start = window.scrollY || document.documentElement.scrollTop;
  if (start <= 0) return;
  const duration = Math.min(1300, 450 + start / 10);
  const startTime = performance.now();
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const t = Math.min(1, (now - startTime) / duration);
    const y = Math.round(start * (1 - easeInOut(t)));
    window.scrollTo(0, y);
    if (t < 1) topAnimation = requestAnimationFrame(step);
    else window.scrollTo(0, 0);
  };
  topAnimation = requestAnimationFrame(step);
}
