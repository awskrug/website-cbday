import { describe, expect, it } from 'vitest';
import { BUILDERS, EVENT, HEROES, SLOTS, TRACKS } from './data.js';
import { CATEGORY_ICONS } from './assets/icons.js';
import { speakerPhoto } from './assets/speakers/index.js';

describe('data.js 발표자', () => {
  const all = [...BUILDERS, ...HEROES];

  it('2027 발표자 12명(빌더 9, 히어로 3)이 들어 있다', () => {
    expect(BUILDERS).toHaveLength(9);
    expect(HEROES).toHaveLength(3);
  });

  it.each(all.map((s) => [s.name, s]))('%s: 이름·제목·소개가 있고 분야 아이콘과 사진 파일이 있다', (_, s) => {
    expect(s.name).toBeTruthy();
    expect(s.talk).toBeTruthy();
    expect(s.bio).toBeTruthy();
    expect(s.abstract).toBeTruthy();
    expect(CATEGORY_ICONS[s.cat]).toBeTruthy();
    expect(speakerPhoto(s.photo)).toBeTruthy();
  });
});

describe('data.js 타임테이블', () => {
  const toMin = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };
  const ranges = SLOTS.map((slot) => slot.time.split(' ~ ').map(toMin));

  it('시간이 겹치지 않고 순서대로 이어진다', () => {
    ranges.forEach(([start, end], i) => {
      expect(start, SLOTS[i].time).toBeLessThan(end);
      if (i > 0) expect(start, SLOTS[i].time).toBeGreaterThanOrEqual(ranges[i - 1][1]);
    });
  });

  it('트랙 슬롯마다 트랙 수만큼 세션이 있다', () => {
    expect(TRACKS.map((t) => t.name)).toEqual(['Builder Edition', 'Performance Edition', 'Secure Edition']);
    SLOTS.filter((slot) => slot.tracks).forEach((slot) => expect(slot.tracks).toHaveLength(TRACKS.length));
  });

  // 트랙 세션, 한 줄 안의 세션들(키노트·패널톡), 전체 세션을 한데 모은 것
  const allSessions = () => SLOTS.flatMap((slot) => slot.tracks ?? slot.parts ?? (slot.by ? [slot] : []));

  it('발표자 12명이 모두 타임테이블에 한 번씩 나오고 제목에 발표 제목이, 소개에 발표 소개가 들어간다', () => {
    [...BUILDERS, ...HEROES].forEach((s) => {
      const mine = allSessions().filter((t) => t.by.startsWith(`${s.name} ·`));
      expect(mine, s.name).toHaveLength(1);
      expect(mine[0].title).toContain(s.talk);
      expect(mine[0].abstract).toBe(s.abstract);
    });
  });

  it('13:00 ~ 13:50 한 줄 안에 박상운 키노트와 히어로 패널톡이 함께 있다', () => {
    const park = HEROES.find((h) => h.name === '박상운');
    expect(SLOTS.find((slot) => slot.time.startsWith('13:30'))).toBeUndefined(); // 두 줄로 나누지 않는다
    expect(SLOTS.filter((slot) => slot.time.startsWith('13:00'))).toEqual([
      {
        time: '13:00 ~ 13:50',
        parts: [
          { title: `오프닝 & 키노트: ${park.talk}`, by: '박상운 · Serverless Hero', abstract: park.abstract, aboutLabel: '키노트 소개' },
          { title: '히어로 패널톡', by: '유정열 · 박태성 · 변규현' },
        ],
      },
    ]);
  });

  it('카드에 키노트 표시가 붙는 발표자는 박상운 한 명이다', () => {
    expect([...BUILDERS, ...HEROES].filter((s) => s.keynote).map((s) => s.name)).toEqual(['박상운']);
  });

  it('박상운 자리(14:45 Track C)에 이상현, 정영진 자리(16:45 Track A)에 배진수가 들어가고 정영진은 빠진다', () => {
    const at = (time) => SLOTS.find((slot) => slot.time === time).tracks;
    expect(at('14:45 ~ 15:15')[2].by).toBe('이상현 · Serverless Hero');
    expect(at('16:45 ~ 17:15')[0].by).toBe('배진수 · Developer Tools CB');
    expect(BUILDERS.find((b) => b.name === '정영진')).toBeUndefined();
  });

  it('송상병 발표 제목이 바뀐 제목이다', () => {
    expect(BUILDERS.find((b) => b.name === '송상병').talk).toBe('Amazon Bedrock Gateway, 기존 LLM Gateway와 무엇이 다른가?');
  });

  it('14:45 Track B는 발표자 공개 전이라 제목과 소개만 보인다', () => {
    const trackB = SLOTS.find((slot) => slot.time === '14:45 ~ 15:15').tracks[1];
    expect(trackB.title).toBe('제 에이전트, 그린라이트인가요? 촉 말고 증명으로 답하는 자동추론');
    expect(trackB.by).toBe('AWS Hero · 추후 공개');
    expect(trackB.abstract).toMatch(/^AI에게 일을 맡기려니 .*좋은 점과 아쉬운 점을 들려드립니다\.$/);
  });

  it('분야 뒤에 히어로는 Hero, 빌더는 CB를 붙인다', () => {
    const byOf = (name) => allSessions().find((t) => t.by.startsWith(`${name} ·`)).by;
    HEROES.forEach((h) => expect(byOf(h.name)).toBe(`${h.name} · ${h.cat} Hero`));
    BUILDERS.forEach((b) => expect(byOf(b.name)).toBe(`${b.name} · ${b.cat} CB`));
  });
});

describe('참가 신청', () => {
  it('신청 링크가 이벤터스 CB Day 2027 페이지다', () => {
    expect(EVENT.applyUrl).toBe('https://event-us.kr/awskrug/event/142749');
  });
});
