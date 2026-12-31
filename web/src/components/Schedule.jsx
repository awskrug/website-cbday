import { useId, useState } from 'react';
import { SLOTS, TRACKS } from '../data.js';
import { ArrowsUp } from './marks.jsx';
import Preparing from './Preparing.jsx';

// 세션 한 칸. 발표 소개가 있으면 칸 어디를 눌러도 펼치고 접는다. 버튼 글자는 label(기본 "발표 소개").
// 키보드 사용자는 안의 "발표 소개" 버튼을 쓴다. 버튼 클릭도 칸으로 올라와 한 번만 토글된다.
function SessionCell({ className, abstract, label = '발표 소개', children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggle = () => {
    if (window.getSelection?.().toString()) return; // 글자를 드래그해 고르는 중이면 그대로 둔다
    setOpen((v) => !v);
  };
  if (!abstract) return <div className={className}>{children}</div>;
  return (
    <div className={`${className} has-about`} onClick={toggle}>
      {children}
      <button type="button" className="session-more" aria-expanded={open} aria-controls={id}>
        {label}
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <p id={id} className="session-about" hidden={!open}>
        {abstract}
      </p>
    </div>
  );
}

// 전체 세션 한 줄에 들어가는 세션들. 키노트와 패널톡처럼 여럿이면 parts에 담는다.
const partsOf = (slot) => slot.parts ?? [slot];

function DesktopTable({ slots, tracks }) {
  return (
    <div className="only-d schedule-desk" data-reveal>
      <div className="tape schedule-tape l" aria-hidden="true" />
      <div className="tape schedule-tape r" aria-hidden="true" />
      <div className="schedule-scroll">
        <div className="schedule-table" data-testid="schedule-table">
          <div className="schedule-row schedule-th">
            <div>TIME</div>
            {tracks.map((t) => (
              <div key={t.id} className="schedule-th-track">
                <span>{`TRACK ${t.id} · ${t.name.toUpperCase()}`}</span>
                <span className="schedule-th-desc">{t.desc}</span>
              </div>
            ))}
          </div>
          {slots.map((slot, i) => (
            <div
              key={slot.time}
              className={slot.isBreak ? 'schedule-row schedule-tr brk' : 'schedule-row schedule-tr'}
              style={{ '--i': i }}
            >
              <div className="schedule-time">{slot.time}</div>
              {slot.tracks ? (
                slot.tracks.map((t, i) => (
                  <SessionCell key={i} className="schedule-track" abstract={t.abstract}>
                    <div className="schedule-title">{t.title}</div>
                    <div className="schedule-by">{t.by}</div>
                  </SessionCell>
                ))
              ) : (
                <div className="schedule-all">
                  {partsOf(slot).map((p, i) => (
                    <SessionCell key={i} className="schedule-part" abstract={p.abstract} label={p.aboutLabel}>
                      <div className="schedule-title">{p.title}</div>
                      {p.by && <div className="schedule-by">{p.by}</div>}
                    </SessionCell>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileList({ slots, tracks }) {
  const [track, setTrack] = useState(0);
  const tabs = ['전체', ...tracks.map((t) => `${t.id} · ${t.short}`)];
  return (
    <div className="only-m mflex schedule-mobile" data-testid="schedule-mobile" data-reveal>
      <div role="group" aria-label="트랙 선택" className="track-tabs">
        {tabs.map((label, i) => (
          <button key={label} type="button" className="track-tab" onClick={() => setTrack(i)} aria-pressed={track === i}>
            {label}
          </button>
        ))}
      </div>
      {slots.map((slot, i) => (
        <div key={slot.time} className="mslot" style={{ '--i': i }}>
          {slot.tracks ? (
            <>
              <div className="mslot-time">{slot.time}</div>
              {slot.tracks.map((t, i) =>
                track === 0 || track === i + 1 ? (
                  <SessionCell key={i} className="mslot-card" abstract={t.abstract}>
                    <span className="mslot-track">{`Track ${tracks[i].id} · ${tracks[i].name}`}</span>
                    <span className="mslot-title">{t.title}</span>
                    <span className="mslot-by">{t.by}</span>
                  </SessionCell>
                ) : null,
              )}
            </>
          ) : (
            <div className="mslot-all">
              <span className="mslot-all-time">{slot.time}</span>
              <div className="mslot-parts">
                {partsOf(slot).map((p, i) => (
                  <SessionCell key={i} className="mslot-all-text" abstract={p.abstract} label={p.aboutLabel}>
                    <span className="mslot-all-title">{p.title}</span>
                    {p.by && <span className="mslot-all-by">{p.by}</span>}
                  </SessionCell>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Schedule({ slots = SLOTS, tracks = TRACKS }) {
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
            <DesktopTable slots={slots} tracks={tracks} />
            <MobileList slots={slots} tracks={tracks} />
          </>
        )}
      </div>
    </section>
  );
}
