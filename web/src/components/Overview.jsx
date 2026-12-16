import { ArrowsUp } from './marks.jsx';

const FRAGILE = ['FRAGILE', 'NEW FEATURES INSIDE', 'HANDLE WITH CURIOSITY', 'FRAGILE', 'NEW FEATURES INSIDE', 'HANDLE WITH CURIOSITY', 'FRAGILE', 'NEW FEATURES INSIDE'];

export default function Overview() {
  return (
    <section id="overview">
      <div className="mark overview-mark" aria-hidden="true">
        <ArrowsUp size={44} />
        <div className="overview-label">
          SIZE 60
          <br />
          MAX 20KG
        </div>
      </div>
      <div className="wrap overview-inner">
        <div className="overview-copy">
          <p className="tag">PROGRAM MISSION</p>
          <h2 className="overview-h2">
            AWS
            <br />
            COMMUNITY
            <br />
            BUILDERS DAY
            <br />
            KOREA<span>는</span>
          </h2>
          <p className="overview-lead">커뮤니티 Builder와 Hero가 각자의 전문 분야에 대한 세션과 인사이트를 제공하는 행사입니다.</p>
        </div>
        <div className="overview-card-wrap">
          <div className="tape overview-tape" aria-hidden="true" />
          <div className="paper-card">
            <div className="overview-card-head">
              <h3>AWS Community Builder란?</h3>
              <span className="overview-card-dot" aria-hidden="true" />
            </div>
            <div className="overview-card-body">
              <p>AWS Community Builder 프로그램은 AWS에 대한 열정과 지식을 공유하는 기술 커뮤니티 리더들을 위한 글로벌 프로그램입니다.</p>
              <p>이 프로그램은 AWS 전문가들이 기술 콘텐츠를 작성하고 네트워킹하며, AWS와 직접 소통할 수 있는 기회를 제공합니다.</p>
              <p>Community Builder들은 자신의 전문 분야에서 AWS 서비스와 모범사례를 공유하며, 커뮤니티의 성장과 발전에 기여합니다.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="fragile" aria-hidden="true">
        <div className="fragile-row">
          {FRAGILE.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
