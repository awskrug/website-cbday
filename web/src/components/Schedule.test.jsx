import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import Schedule from './Schedule.jsx';

const slots = [
  { time: '12:30 ~ 13:00', title: '입장 및 등록', isBreak: true },
  { time: '13:00 ~ 13:50', title: '키노트: 히어로 패널톡', by: '가 · 나 · 다' },
  {
    time: '14:00 ~ 14:35',
    tracks: [
      { title: '첫째 트랙 발표', by: 'A · DB', abstract: '첫째 발표의 소개 문장입니다.' },
      { title: '둘째 트랙 리인벤트 Recap', by: 'B · AI' },
      { title: '셋째 트랙 발표', by: 'C · Security' },
    ],
  },
];

const tracks = [
  { id: 'A', name: 'Builder Edition', short: 'Builder', desc: '빌더 트랙' },
  { id: 'B', name: 'Performance Edition', short: 'Performance', desc: '인프라 트랙' },
  { id: 'C', name: 'Secure Edition', short: 'Secure', desc: '운영 트랙' },
];

describe('Schedule', () => {
  it('일정이 없으면 "타임테이블 준비 중"만 보이고 표는 없다', () => {
    render(<Schedule slots={[]} />);
    expect(screen.getByText('타임테이블 준비 중')).toBeInTheDocument();
    expect(screen.queryByText('TRACK A · BUILDER EDITION')).toBeNull();
  });

  it('3트랙 슬롯은 세 제목이 모두 보이고 RE:INVENT RECAP 배지는 붙지 않는다', () => {
    render(<Schedule slots={slots} />);
    const table = screen.getByTestId('schedule-table');
    expect(within(table).getByText('첫째 트랙 발표')).toBeInTheDocument();
    expect(within(table).getByText('둘째 트랙 리인벤트 Recap')).toBeInTheDocument();
    expect(within(table).getByText('셋째 트랙 발표')).toBeInTheDocument();
    expect(screen.queryByText('RE:INVENT RECAP')).toBeNull();
  });

  it('표 머리글에 트랙 이름과 설명이 보인다', () => {
    render(<Schedule slots={slots} tracks={tracks} />);
    const table = screen.getByTestId('schedule-table');
    expect(within(table).getByText('TRACK A · BUILDER EDITION')).toBeInTheDocument();
    expect(within(table).getByText('인프라 트랙')).toBeInTheDocument();
  });

  it('모바일에서도 전체 세션의 발표자가 보인다', () => {
    render(<Schedule slots={slots} tracks={tracks} />);
    const mobile = screen.getByTestId('schedule-mobile');
    expect(within(mobile).getByText('가 · 나 · 다')).toBeInTheDocument();
  });

  it('모바일 트랙 탭에서 B · Performance를 고르면 트랙 B 발표만 남는다', () => {
    render(<Schedule slots={slots} tracks={tracks} />);
    const mobile = screen.getByTestId('schedule-mobile');
    fireEvent.click(within(mobile).getByRole('button', { name: 'B · Performance' }));
    expect(within(mobile).getByRole('button', { name: 'B · Performance' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(mobile).queryByText('첫째 트랙 발표')).toBeNull();
    expect(within(mobile).getByText('둘째 트랙 리인벤트 Recap')).toBeInTheDocument();
    expect(within(mobile).getByText('입장 및 등록')).toBeInTheDocument();
  });

  it('한 줄에 키노트와 패널톡이 함께 보이고, 소개가 있는 키노트는 데스크톱·모바일 모두 펼칠 수 있다', () => {
    const withKeynote = [
      {
        time: '13:00 ~ 13:50',
        parts: [
          { title: '키노트: 첫 발표', by: '라 · Serverless Hero', abstract: '키노트의 소개 문장입니다.', aboutLabel: '키노트 소개' },
          { title: '히어로 패널톡', by: '가 · 나 · 다' },
        ],
      },
    ];
    render(<Schedule slots={withKeynote} tracks={tracks} />);
    const row = screen.getByText('13:00 ~ 13:50', { selector: '.schedule-time' }).parentElement;
    expect(within(row).getByText('키노트: 첫 발표')).toBeInTheDocument();
    expect(within(row).getByText('히어로 패널톡')).toBeInTheDocument();
    expect(within(row).getByText('가 · 나 · 다')).toBeInTheDocument();
    expect(screen.getAllByText('히어로 패널톡')).toHaveLength(2); // 데스크톱 + 모바일
    expect(screen.queryByRole('button', { name: /발표 소개/ })).toBeNull(); // 키노트 버튼은 "키노트 소개"로 보인다
    const buttons = screen.getAllByRole('button', { name: /키노트 소개/ });
    const keynoteButtons = buttons.filter((b) => b.closest('.schedule-all, .mslot-all'));
    expect(keynoteButtons).toHaveLength(2);
    const about = document.getElementById(keynoteButtons[0].getAttribute('aria-controls'));
    expect(about).not.toBeVisible();
    fireEvent.click(keynoteButtons[0]);
    expect(about).toBeVisible();
    expect(about).toHaveTextContent('키노트의 소개 문장입니다.');
  });

  it('발표 소개를 누르면 소개가 펼쳐지고 다시 누르면 접힌다', () => {
    render(<Schedule slots={slots} tracks={tracks} />);
    const table = screen.getByTestId('schedule-table');
    const toggles = within(table).getAllByRole('button', { name: '발표 소개' });
    expect(toggles).toHaveLength(1);
    const about = within(table).getByText('첫째 발표의 소개 문장입니다.');
    expect(about).not.toBeVisible();
    fireEvent.click(toggles[0]);
    expect(toggles[0]).toHaveAttribute('aria-expanded', 'true');
    expect(about).toBeVisible();
    fireEvent.click(toggles[0]);
    expect(about).not.toBeVisible();
  });

  it('모바일 카드에도 발표 소개 버튼이 있다', () => {
    render(<Schedule slots={slots} tracks={tracks} />);
    const mobile = screen.getByTestId('schedule-mobile');
    fireEvent.click(within(mobile).getByRole('button', { name: '발표 소개' }));
    expect(within(mobile).getByText('첫째 발표의 소개 문장입니다.')).toBeVisible();
  });

  it('세션 칸의 제목을 눌러도 발표 소개가 펼쳐지고, 다시 누르면 접힌다', () => {
    render(<Schedule slots={slots} tracks={tracks} />);
    const table = screen.getByTestId('schedule-table');
    const about = within(table).getByText('첫째 발표의 소개 문장입니다.');
    fireEvent.click(within(table).getByText('첫째 트랙 발표'));
    expect(about).toBeVisible();
    expect(within(table).getByRole('button', { name: '발표 소개' })).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(within(table).getByText('A · DB'));
    expect(about).not.toBeVisible();
  });
});
