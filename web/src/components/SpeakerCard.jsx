import { useId, useState } from 'react';
import { CATEGORY_ICONS } from '../assets/icons.js';
import { ReplayIcon } from './marks.jsx';

export default function SpeakerCard({ speaker, hero = false }) {
  const [on, setOn] = useState(false);
  const bioId = useId();
  const { name, cat, bio, talk } = speaker;
  const icon = CATEGORY_ICONS[cat];
  return (
    <button
      type="button"
      className={on ? 'flip on' : 'flip'}
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      aria-label={`${name}, ${talk}`}
      aria-describedby={bioId}
    >
      <span className="flipin">
        <span className="face front">
          <span className="face-cat">
            {icon && <img src={icon} alt="" />}
            <span className="face-cat-name">{cat}</span>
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
            <span className="back-initial">{name.slice(0, 1)}</span>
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
