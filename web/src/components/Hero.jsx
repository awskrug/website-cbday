import { useState } from 'react';
import { EVENT, VENUE } from '../data.js';
import { formatDates } from '../lib/countdown.js';
import ApplyButton from './ApplyButton.jsx';
import BoxStage from './BoxStage.jsx';

// 뒤쪽 벨트 위로 흐르는 소포. 앞 4개를 1800px 뒤에 한 번 더 놓아 끊김 없이 돈다.
// [left, 폭, 높이, 색, 테이프 left, 테이프 높이, 테이프 색]
const PARCELS = [
  [120, 120, 64, '#C59A64', 52, 32, '#231F1C'],
  [520, 160, 52, '#BD905A', 72, 26, '#D1006F'],
  [980, 100, 70, '#C9A06F', 42, 35, '#231F1C'],
  [1500, 140, 56, '#C59A64', 62, 28, '#D1006F'],
];

export default function Hero() {
  const [run, setRun] = useState(true);
  const { dateShort, dateBig } = formatDates(EVENT.date);
  return (
    <section id="top" className={run ? 'hero-run' : ''} data-pausable>
      <div className="backline" aria-hidden="true" />
      <div className="parcels" aria-hidden="true">
        {[0, 1800].flatMap((offset) =>
          PARCELS.map(([left, w, h, bg, tl, th, tc]) => (
            <i key={left + offset} style={{ left: `${left + offset}px`, width: `${w}px`, height: `${h}px`, background: bg }}>
              <b style={{ left: `${tl}px`, width: '16px', height: `${th}px`, background: tc }} />
            </i>
          )),
        )}
      </div>
      <div className="belt" aria-hidden="true">
        <div className="belt-top" />
        <div className="rollers" />
        <div className="belt-stripe" />
      </div>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">AWS Community Builders Day Korea 2027</p>
          <h1 className="hero-h1">
            UNBOXING
            <br />
            <span>RE:INVENT</span>
          </h1>
          <p className="hero-tag">
            12월 라스베이거스에서 온 선물,
            <br />
            1월 대개봉.
          </p>
          <div className="only-m ticket-m">
            <div className="ticket-m-grid">
              <div className="ticket-m-cell">
                <span className="ticket-m-label">일시</span>
                <span className="ticket-m-date">{dateShort}</span>
                <span className="ticket-m-sub">
                  {EVENT.start}–{EVENT.end}
                </span>
              </div>
              <div className="ticket-m-cell">
                <span className="ticket-m-label">장소</span>
                <span className="ticket-m-venue">{VENUE.name}</span>
                <span className="ticket-m-sub">{VENUE.floor}</span>
              </div>
            </div>
          </div>
          <div className="only-d ticket">
            <div className="tape ticket-tape" aria-hidden="true" />
            <div className="ticket-part">
              <span className="ticket-label">일시</span>
              <span className="ticket-date">{dateBig}</span>
              <span className="ticket-sub">
                {EVENT.weekdayKo} {EVENT.start} – {EVENT.end}
              </span>
            </div>
            <div className="ticket-perf" aria-hidden="true">
              <span className="ticket-notch l" />
              <span className="ticket-notch r" />
            </div>
            <div className="ticket-part">
              <span className="ticket-label">장소</span>
              <span className="ticket-venue">{VENUE.name}</span>
              <span className="ticket-sub">
                {VENUE.nameKo} {VENUE.floor}, {VENUE.city}
              </span>
            </div>
          </div>
          <div className="only-d hero-actions">
            <ApplyButton className="cta-lg" />
            <a className="solid cta-lg" href="#schedule">
              세션 보기
            </a>
          </div>
        </div>
        <BoxStage run={run} setRun={setRun} />
      </div>
    </section>
  );
}
