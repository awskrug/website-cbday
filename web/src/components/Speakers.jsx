import { BUILDERS, HEROES } from '../data.js';
import { ArrowsUp, Glass } from './marks.jsx';
import Preparing from './Preparing.jsx';
import SpeakerCard from './SpeakerCard.jsx';

function Group({ title, list, hero = false, later = false }) {
  return (
    <>
      <div className={later ? 'group-head later' : 'group-head'}>
        <h3 className={hero ? 'group-tag hero' : 'group-tag'}>{title}</h3>
        <span className="group-count">
          <span aria-hidden="true">{list.length}</span>
          <span className="sr-only">{list.length}명</span>
        </span>
        <span className="group-line" aria-hidden="true" />
      </div>
      <div className="speaker-grid" data-reveal>
        {list.map((s, i) => (
          <SpeakerCard key={`${s.name}-${s.talk}`} speaker={s} hero={hero} index={i} />
        ))}
      </div>
    </>
  );
}

export default function Speakers({ builders = BUILDERS, heroes = HEROES }) {
  const empty = builders.length === 0 && heroes.length === 0;
  return (
    <section id="speakers">
      <div className="mark speakers-mark" aria-hidden="true">
        <Glass />
        <ArrowsUp size={44} />
      </div>
      <div className="wrap speakers-inner">
        <div className="h2-row">
          <h2 className="h2-big">SPEAKERS</h2>
          <p className="h2-sub">발표자</p>
        </div>
        {empty ? (
          <Preparing title="발표자 준비 중" body="2027 발표자를 모시고 있어요. 확정되면 이곳에 공개합니다." />
        ) : (
          <>
            {builders.length > 0 && <Group title="AWS COMMUNITY BUILDERS" list={builders} />}
            {heroes.length > 0 && <Group title="AWS HEROES" list={heroes} hero later={builders.length > 0} />}
          </>
        )}
      </div>
    </section>
  );
}
