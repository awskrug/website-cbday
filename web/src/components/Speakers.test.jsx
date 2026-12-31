import { afterEach, describe, expect, it } from 'vitest';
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

  it('사진이 있으면 카드 뒷면에 사진을, 없으면 이름 첫 글자를 보인다', () => {
    const { container } = render(
      <Speakers builders={[{ ...builders[0], photo: 'kim-dongil.jpg' }, builders[1]]} heroes={[]} />,
    );
    const [withPhoto, without] = container.querySelectorAll('.back-who');
    expect(withPhoto.querySelector('img.back-photo').getAttribute('src')).toMatch(/kim-dongil.*\.jpg/);
    expect(withPhoto.querySelector('.back-initial')).toBeNull();
    expect(without.querySelector('img')).toBeNull();
    expect(without.querySelector('.back-initial')).toHaveTextContent('김');
  });

  it('키노트 발표자 카드에는 Keynote 표시가 Hero 표시 앞에 붙는다', () => {
    const heroes = [
      { name: '가나다', cat: 'Serverless', bio: '소개', talk: '키노트 발표', keynote: true },
      { name: '라마바', cat: 'Serverless', bio: '소개', talk: '트랙 발표' },
    ];
    const { container } = render(<Speakers builders={[]} heroes={heroes} />);
    const [keynote, other] = container.querySelectorAll('.face-cat');
    expect([...keynote.querySelectorAll('span')].map((el) => el.textContent)).toEqual(['Serverless', 'Keynote', 'Hero']);
    expect(other.querySelector('.face-keynote')).toBeNull();
  });

  describe('마우스 기울기', () => {
    afterEach(() => {
      delete window.matchMedia;
    });

    it('마우스가 있는 쪽 모서리가 눌리듯 카드가 기울고, 벗어나면 돌아온다', () => {
      window.matchMedia = (q) => ({ matches: q.includes('hover: hover') });
      render(<Speakers builders={builders} heroes={[]} />);
      const card = screen.getAllByRole('button', { pressed: false })[0];
      card.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 });
      fireEvent.mouseMove(card, { clientX: 200, clientY: 0 });
      expect(card.style.getPropertyValue('--ry')).toBe('6deg');
      expect(card.style.getPropertyValue('--rx')).toBe('6deg');
      fireEvent.mouseLeave(card);
      expect(card.style.getPropertyValue('--ry')).toBe('');
      expect(card.style.getPropertyValue('--rx')).toBe('');
    });

    it('터치 화면처럼 마우스를 올릴 수 없는 기기에서는 기울지 않는다', () => {
      window.matchMedia = () => ({ matches: false });
      render(<Speakers builders={builders} heroes={[]} />);
      const card = screen.getAllByRole('button', { pressed: false })[0];
      card.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 });
      fireEvent.mouseMove(card, { clientX: 200, clientY: 0 });
      expect(card.style.getPropertyValue('--ry')).toBe('');
    });
  });
});
