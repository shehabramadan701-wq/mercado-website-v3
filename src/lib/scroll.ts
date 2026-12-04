/**
 * الـ scroll طبيعي بتاع المتصفح (من غير مكتبات) — أي مكان عايز ينزل لسكشن
 * يستخدم scrollToSection('id').
 */
export function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/** بيقفل الـ scroll (وقت الـ Preloader / المنيو / الـ Modal) */
export function setScrollLock(value: boolean) {
  document.documentElement.classList.toggle('scroll-locked', value);
}
