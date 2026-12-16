import { useState } from 'react';
import { SLOTS } from '../data.js';
import { ArrowsUp } from './marks.jsx';
import Preparing from './Preparing.jsx';

const TABS = ['전체', 'Track 1', 'Track 2', 'Track 3'];
const isRecap = (title) => /리인벤트/.test(title);

function Recap() {
  return <span className="recap">RE:INVENT RECAP</span>;
}

function DesktopTable({ slots }) {
  return (
    <div className="only-d schedule-desk">
      <div className="tape schedule-tape l" aria-hidden="true" />
      <div className="tape schedule-tape r" aria-hidden="true" />
      <div className="schedule-scroll">
        <div className="schedule-table" data-testid="schedule-table">
          <div className="schedule-row schedule-th">
            <div>TIME</div>
            <div>TRACK 1</div>
            <div>TRACK 2</div>
            <div>TRACK 3</div>
          </div>
          {slots.map((slot) => (
            <div key={slot.time} className={slot.isBreak ? 'schedule-row schedule-tr brk' : 'schedule-row schedule-tr'}>
              <div className="schedule-time">{slot.time}</div>
              {slot.tracks ? (
                slot.tracks.map((t, i) => (
                  <div key={i} className="schedule-track">
                    {isRecap(t.title) && <Recap />}
                    <div className="schedule-title">{t.title}</div>
                    <div className="schedule-by">{t.by}</div>
                  </div>
                ))
              ) : (
                <div className="schedule-all">
                  <div className="schedule-title">{slot.title}</div>
                  {slot.by && <div className="schedule-by">{slot.by}</div>}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileList({ slots }) {
  const [track, setTrack] = useState(0);
  return (
    <div className="only-m mflex schedule-mobile" data-testid="schedule-mobile">
      <div role="group" aria-label="트랙 선택" className="track-tabs">
        {TABS.map((label, i) => (
          <button key={label} type="button" className="track-tab" onClick={() => setTrack(i)} aria-pressed={track === i}>
            {label}
          </button>
        ))}
      </div>
      {slots.map((slot) => (
        <div key={slot.time} className="mslot">
          {slot.tracks ? (
            <>
              <div className="mslot-time">{slot.time}</div>
              {slot.tracks.map((t, i) =>
                track === 0 || track === i + 1 ? (
                  <div key={i} className="mslot-card">
                    <span className="mslot-track">Track {i + 1}</span>
                    {isRecap(t.title) && <Recap />}
                    <span className="mslot-title">{t.title}</span>
                    <span className="mslot-by">{t.by}</span>
                  </div>
                ) : null,
              )}
            </>
          ) : (
            <div className="mslot-all">
              <span className="mslot-all-time">{slot.time}</span>
              <span className="mslot-all-title">{slot.title}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Schedule({ slots = SLOTS }) {
  return (
    <section id="schedule" className="flute">
      <div className="wrap schedule-inner">
        <div className="schedule-head">
          <div className="schedule-head-copy">
            <p className="tag tag-light">TIMETABLE</p>
            <div className="h2-row">
              <h2 className="h2-big">SCHEDULE</h2>
              <p className="h2-sub">타임테이블</p>
            </div>
          </div>
          <ArrowsUp size={72} color="#FFFFFF" strokeWidth={3.5} />
        </div>
        {slots.length === 0 ? (
          <Preparing title="타임테이블 준비 중" body="세션과 시간표가 정해지면 이곳에 공개합니다." />
        ) : (
          <>
            <DesktopTable slots={slots} />
            <MobileList slots={slots} />
          </>
        )}
      </div>
    </section>
  );
}
