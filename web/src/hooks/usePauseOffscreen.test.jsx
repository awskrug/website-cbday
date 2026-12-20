import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { usePauseOffscreen } from './usePauseOffscreen.js';

function Page() {
  usePauseOffscreen();
  return <div data-pausable data-testid="hero" className="hero" />;
}

describe('usePauseOffscreen', () => {
  let io;
  beforeEach(() => {
    window.IntersectionObserver = class {
      constructor(cb) {
        this.cb = cb;
        io = this;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  });
  afterEach(() => {
    delete window.IntersectionObserver;
  });

  it('화면 밖으로 나가면 data-off를 붙여 애니메이션을 멈추고, 돌아오면 뗀다', () => {
    render(<Page />);
    const hero = screen.getByTestId('hero');
    io.cb([{ target: hero, isIntersecting: false }]);
    expect(hero).toHaveAttribute('data-off');
    io.cb([{ target: hero, isIntersecting: true }]);
    expect(hero).not.toHaveAttribute('data-off');
    expect(hero).toHaveClass('hero');
  });
});
