import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import Schedule from './Schedule.jsx';

const slots = [
  { time: '12:30 ~ 13:00', title: '입장 및 등록', isBreak: true },
  {
    time: '14:00 ~ 14:35',
    tracks: [
      { title: '첫째 트랙 발표', by: 'A · DB' },
      { title: '둘째 트랙 리인벤트 Recap', by: 'B · AI' },
      { title: '셋째 트랙 발표', by: 'C · Security' },
    ],
  },
];

describe('Schedule', () => {
  it('일정이 없으면 "타임테이블 준비 중"만 보이고 표는 없다', () => {
    render(<Schedule slots={[]} />);
    expect(screen.getByText('타임테이블 준비 중')).toBeInTheDocument();
    expect(screen.queryByText('TRACK 1')).toBeNull();
  });

  it('3트랙 슬롯은 세 제목이 모두 보이고 리인벤트 배지가 붙는다', () => {
    render(<Schedule slots={slots} />);
    const table = screen.getByTestId('schedule-table');
    expect(within(table).getByText('첫째 트랙 발표')).toBeInTheDocument();
    expect(within(table).getByText('둘째 트랙 리인벤트 Recap')).toBeInTheDocument();
    expect(within(table).getByText('셋째 트랙 발표')).toBeInTheDocument();
    expect(within(table).getAllByText('RE:INVENT RECAP')).toHaveLength(1);
  });

  it('모바일 트랙 탭에서 Track 2를 고르면 Track 2 발표만 남는다', () => {
    render(<Schedule slots={slots} />);
    const mobile = screen.getByTestId('schedule-mobile');
    fireEvent.click(within(mobile).getByRole('button', { name: 'Track 2' }));
    expect(within(mobile).getByRole('button', { name: 'Track 2' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(mobile).queryByText('첫째 트랙 발표')).toBeNull();
    expect(within(mobile).getByText('둘째 트랙 리인벤트 Recap')).toBeInTheDocument();
    expect(within(mobile).getByText('입장 및 등록')).toBeInTheDocument();
  });
});
