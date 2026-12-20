import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { useNow } from './useNow.js';

function Clock({ id }) {
  return <span data-testid={id}>{useNow()}</span>;
}

describe('useNow', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('시계를 쓰는 컴포넌트가 여럿이어도 타이머는 하나이고, 1초마다 함께 갱신된다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_000_000);
    const spy = vi.spyOn(globalThis, 'setInterval');
    render(
      <>
        <Clock id="a" />
        <Clock id="b" />
      </>,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByTestId('a')).toHaveTextContent('1001000');
    expect(screen.getByTestId('b')).toHaveTextContent('1001000');
  });

  it('시계를 쓰는 컴포넌트가 모두 사라지면 타이머도 멈춘다', () => {
    vi.useFakeTimers();
    const clear = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = render(<Clock id="a" />);
    unmount();
    expect(clear).toHaveBeenCalledTimes(1);
  });
});
