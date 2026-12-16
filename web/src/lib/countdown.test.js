import { describe, expect, it } from 'vitest';
import { eventStartMs, formatDates, getCountdown } from './countdown.js';

const DAY = 864e5;
const HOUR = 36e5;
const MIN = 6e4;
const SEC = 1e3;

describe('eventStartMs', () => {
  it('행사 시작 시각을 KST로 해석한다', () => {
    expect(eventStartMs('2027-01-16', '13:00')).toBe(Date.UTC(2027, 0, 16, 4, 0, 0));
  });
});

describe('getCountdown', () => {
  const target = Date.UTC(2027, 0, 16, 4, 0, 0);

  it('남은 시간을 일(패딩 없음)과 2자리 시·분·초로 나눈다', () => {
    const now = target - (1 * DAY + 2 * HOUR + 3 * MIN + 4 * SEC);
    expect(getCountdown(target, now)).toEqual({ d: '1', h: '02', m: '03', s: '04', dday: 1 });
  });

  it('D-day는 KST 달력 날짜로 센다: 행사 당일 오전 9시는 D-0', () => {
    expect(getCountdown(target, Date.UTC(2027, 0, 16, 0, 0, 0)).dday).toBe(0);
  });

  it('D-day는 KST 달력 날짜로 센다: 전날 오전 10시는 D-1', () => {
    expect(getCountdown(target, Date.UTC(2027, 0, 15, 1, 0, 0)).dday).toBe(1);
  });

  it('행사 시작 이후에는 음수 없이 0과 D-0을 보인다', () => {
    expect(getCountdown(target, target + 5 * HOUR)).toEqual({ d: '0', h: '00', m: '00', s: '00', dday: 0 });
  });

  it('정확히 하루 전이면 D-1이다', () => {
    expect(getCountdown(target, target - DAY).dday).toBe(1);
  });
});

describe('formatDates', () => {
  it('짧은 날짜와 요일, 큰 날짜를 만든다', () => {
    expect(formatDates('2027-01-16')).toEqual({ dateShort: '01.16 SAT', dateBig: '2027.01.16' });
  });
});
