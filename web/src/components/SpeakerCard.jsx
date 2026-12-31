import { useId, useState } from 'react';
import { CATEGORY_ICONS } from '../assets/icons.js';
import { speakerPhoto } from '../assets/speakers/index.js';
import { ReplayIcon } from './marks.jsx';

// 마우스가 있는 쪽 모서리가 눌리듯 기운다. 마우스를 올릴 수 있는 기기에서만, 동작 줄이기를 켜지 않았을 때만.
const MAX_TILT = 12;
const canTilt = () =>
  Boolean(window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) &&
  !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const round1 = (v) => Math.round(v * 10) / 10 || 0;

function tilt(e) {
  if (!canTilt()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--rx', `${round1(-py * MAX_TILT)}deg`);
  el.style.setProperty('--ry', `${round1(px * MAX_TILT)}deg`);
}

function untilt(e) {
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
}

export default function SpeakerCard({ speaker, hero = false, index = 0 }) {
  const [on, setOn] = useState(false);
  const bioId = useId();
  const { name, cat, bio, talk } = speaker;
  const icon = CATEGORY_ICONS[cat];
  const photo = speakerPhoto(speaker.photo);
  return (
    <button
      type="button"
      className={on ? 'flip on' : 'flip'}
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      aria-label={`${name}, ${talk}`}
      aria-describedby={bioId}
      style={{ '--i': index }}
      onMouseMove={tilt}
      onMouseLeave={untilt}
    >
      <span className="flipin">
        <span className="face front">
          <span className="face-cat">
            {icon && <img src={icon} alt="" />}
            <span className="face-cat-name">{cat}</span>
            {speaker.keynote && <span className="face-keynote">Keynote</span>}
            {hero && <span className="face-hero">Hero</span>}
          </span>
          <span className="face-talk">{talk}</span>
          <span className="face-foot">
            <span className="face-name">{name}</span>
            <span className="face-more">
              발표자 보기
              <ReplayIcon size={16} />
            </span>
          </span>
        </span>
        <span className="face back">
          <span className="back-who">
            {photo ? (
              <img className="back-photo" src={photo} alt="" loading="lazy" />
            ) : (
              <span className="back-initial">{name.slice(0, 1)}</span>
            )}
            <span className="back-names">
              <span className="back-name">{name}</span>
              <span className="back-cat">{cat}</span>
            </span>
          </span>
          <span id={bioId} className="back-bio">
            {bio}
          </span>
          <span className="back-foot">다시 누르면 발표 제목</span>
        </span>
      </span>
    </button>
  );
}
