import ApplyButton from './ApplyButton.jsx';

export default function CountdownSection({ cd }) {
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
        <div className="countdown-units">
          {units.map(([num, label]) => (
            <div key={label} className="countdown-unit">
              <span className="countdown-num">{num}</span>
              <span className="countdown-u">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
