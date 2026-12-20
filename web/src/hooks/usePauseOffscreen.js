import { useEffect } from 'react';

// data-pausable이 붙은 요소가 화면 밖에 있으면 data-off를 붙여, 안의 무한 애니메이션을 멈춘다(CSS).
// className은 React가 관리하므로 건드리지 않고 data 속성만 쓴다.
export function usePauseOffscreen() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.toggleAttribute('data-off', !entry.isIntersecting));
    });
    document.querySelectorAll('[data-pausable]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
