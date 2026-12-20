import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import CountdownSection from './CountdownSection.jsx';

describe('CountdownSection', () => {
  it('바뀐 숫자만 숫자 판을 새로 그려 뒤집힘 효과가 다시 재생된다', () => {
    const cd = { d: '1', h: '02', m: '03', s: '04', dday: 1 };
    const { container, rerender } = render(<CountdownSection cd={cd} />);
    const before = [...container.querySelectorAll('.countdown-num')];
    rerender(<CountdownSection cd={{ ...cd, s: '03' }} />);
    const after = [...container.querySelectorAll('.countdown-num')];
    expect(after[3]).toHaveTextContent('03');
    expect(after[3]).not.toBe(before[3]);
    expect(after[0]).toBe(before[0]);
  });
});
