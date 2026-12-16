import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ApplyButton from './ApplyButton.jsx';

describe('ApplyButton', () => {
  it('신청 링크가 없으면 누를 수 없는 "신청 준비 중" 버튼이다', () => {
    render(<ApplyButton url="" />);
    expect(screen.getByRole('button', { name: '신청 준비 중' })).toBeDisabled();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('신청 링크가 있으면 새 탭으로 여는 "참가 신청" 링크다', () => {
    render(<ApplyButton url="https://e.com" />);
    const link = screen.getByRole('link', { name: '참가 신청' });
    expect(link).toHaveAttribute('href', 'https://e.com');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
