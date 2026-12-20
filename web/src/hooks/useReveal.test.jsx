import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useReveal } from './useReveal.js';

function Page() {
  useReveal();
  return (
    <>
      <div data-reveal data-testid="a" />
      <div data-reveal data-testid="b" />
    </>
  );
}

describe('useReveal', () => {
  let observers;
  beforeEach(() => {
    observers = [];
    window.IntersectionObserver = class {
      constructor(cb) {
        this.cb = cb;
        this.observed = [];
        this.unobserved = [];
        observers.push(this);
      }
      observe(el) {
        this.observed.push(el);
      }
      unobserve(el) {
        this.unobserved.push(el);
      }
      disconnect() {}
    };
  });
  afterEach(() => {
    delete window.IntersectionObserver;
    delete window.matchMedia;
    document.documentElement.className = '';
  });

  it('화면에 들어온 요소에만 is-in을 붙이고, 붙인 요소는 다시 지켜보지 않는다', () => {
    render(<Page />);
    const [io] = observers;
    expect(io.observed).toHaveLength(2);
    expect(document.documentElement).toHaveClass('js-reveal');
    io.cb([
      { target: screen.getByTestId('a'), isIntersecting: true },
      { target: screen.getByTestId('b'), isIntersecting: false },
    ]);
    expect(screen.getByTestId('a')).toHaveClass('is-in');
    expect(screen.getByTestId('b')).not.toHaveClass('is-in');
    expect(io.unobserved).toEqual([screen.getByTestId('a')]);
  });

  it('IntersectionObserver가 없는 브라우저에서는 숨기지 않고 바로 모두 보인다', () => {
    delete window.IntersectionObserver;
    render(<Page />);
    expect(screen.getByTestId('a')).toHaveClass('is-in');
    expect(screen.getByTestId('b')).toHaveClass('is-in');
    expect(document.documentElement).not.toHaveClass('js-reveal');
  });

  it('동작 줄이기를 켠 사용자에게는 숨기지 않고 바로 모두 보인다', () => {
    window.matchMedia = (q) => ({ matches: q.includes('reduce') });
    render(<Page />);
    expect(observers).toHaveLength(0);
    expect(screen.getByTestId('a')).toHaveClass('is-in');
    expect(document.documentElement).not.toHaveClass('js-reveal');
  });
});
