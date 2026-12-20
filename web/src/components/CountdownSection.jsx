import { useCountdown } from '../hooks/useCountdown.js';
import ApplyButton from './ApplyButton.jsx';

export default function CountdownSection({ cd: given }) {
  const live = useCountdown();
  const cd = given ?? live;
  const units = [
    [cd.d, '일'],
    [cd.h, '시간'],
    [cd.m, '분'],
    [cd.s, '초'],
  ];
  return (
    <section className="countdown" aria-label="행사까지 남은 시간">
      <div className="wrap countdown-inner">
        <div className="countdown-head">
          <h2>상자 개봉까지</h2>
          <ApplyButton className="cta-lg" />
        </div>
        <div className="countdown-units" data-reveal>
          {units.map(([num, label], i) => (
            <div key={label} className="countdown-unit" style={{ '--i': i }}>
              {/* 숫자가 바뀌면 key가 바뀌어 새로 그려지고, 그때마다 뒤집힘 애니메이션이 재생된다. */}
              <span key={num} className="countdown-num">
                {num}
              </span>
              <span className="countdown-u">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
