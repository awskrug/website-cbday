// 행사 시각은 항상 KST(+09:00) 기준. 방문자 시간대와 무관하게 같은 값을 낸다.
const DAY = 864e5;
const KST_OFFSET = 9 * 36e5;
// KST 달력으로 1970-01-01부터 며칠째인지. D-day는 시각이 아니라 날짜 차이로 센다.
const kstDay = (ms) => Math.floor((ms + KST_OFFSET) / DAY);
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const pad2 = (n) => String(n).padStart(2, '0');

export function eventStartMs(dateIso, time) {
  return new Date(`${dateIso}T${time}:00+09:00`).getTime();
}

export function getCountdown(targetMs, nowMs) {
  const left = Math.max(0, targetMs - nowMs);
  return {
    d: String(Math.floor(left / DAY)),
    h: pad2(Math.floor(left / 36e5) % 24),
    m: pad2(Math.floor(left / 6e4) % 60),
    s: pad2(Math.floor(left / 1e3) % 60),
    dday: Math.max(0, kstDay(targetMs) - kstDay(nowMs)),
  };
}

export function formatDates(dateIso) {
  // KST 정오는 UTC로도 같은 날짜라서 getUTCDay로 요일을 구한다.
  const weekday = WEEKDAYS[new Date(`${dateIso}T12:00:00+09:00`).getUTCDay()];
  return {
    dateShort: `${dateIso.slice(5).replace('-', '.')} ${weekday}`,
    dateBig: dateIso.replace(/-/g, '.'),
  };
}
