import { useLayoutEffect } from 'react';

// data-reveal이 붙은 요소가 처음 화면에 들어오면 is-in 클래스를 붙인다(한 번만).
// 등장 전 숨김은 <html class="js-reveal">일 때만 걸리므로, 이 훅이 돌지 않으면 그냥 다 보인다.
// 동작 줄이기를 켰거나 IntersectionObserver가 없으면 숨기지 않고 바로 is-in을 붙인다.
export function useReveal() {
  useLayoutEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')];
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const root = document.documentElement;
    root.classList.add('js-reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' }, // 아주 긴 블록도 조금만 보이면 등장하도록 threshold는 0
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove('js-reveal');
    };
  }, []);
}
