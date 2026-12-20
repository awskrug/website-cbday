import { useSyncExternalStore } from 'react';

// 페이지 전체가 시계 하나를 나눠 쓴다. 1초마다 시계를 쓰는 컴포넌트만 다시 그려진다.
let now = Date.now();
let timer = null;
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const getNow = () => now;

export function useNow() {
  return useSyncExternalStore(subscribe, getNow);
}
