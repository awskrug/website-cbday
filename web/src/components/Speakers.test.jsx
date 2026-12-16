import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Speakers from './Speakers.jsx';

const builders = [
  { name: '홍길동', cat: 'Serverless', bio: '서버리스를 좋아합니다.', talk: 'Lambda 이야기' },
  { name: '김철수', cat: 'DB', bio: '데이터베이스를 좋아합니다.', talk: 'DSQL 이야기' },
];

describe('Speakers', () => {
  it('발표자가 없으면 "발표자 준비 중"만 보이고 카드는 없다', () => {
    const { container } = render(<Speakers builders={[]} heroes={[]} />);
    expect(screen.getByRole('heading', { name: 'SPEAKERS' })).toBeInTheDocument();
    expect(screen.getByText('발표자 준비 중')).toBeInTheDocument();
    expect(container.querySelectorAll('button[aria-pressed]')).toHaveLength(0);
  });

  it('발표자가 있으면 카드가 생기고 누르면 뒤집힌다', () => {
    render(<Speakers builders={builders} heroes={[]} />);
    const cards = screen.getAllByRole('button', { pressed: false });
    expect(cards).toHaveLength(2);
    fireEvent.click(cards[0]);
    expect(cards[0]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByText('발표자 준비 중')).toBeNull();
  });

  it('스크린리더가 카드의 소개글을 보조 설명으로 읽는다', () => {
    render(<Speakers builders={builders} heroes={[]} />);
    const [first, second] = screen.getAllByRole('button', { pressed: false });
    expect(first).toHaveAccessibleDescription('서버리스를 좋아합니다.');
    expect(second).toHaveAccessibleDescription('데이터베이스를 좋아합니다.');
  });
});
