import ApplyButton from './ApplyButton.jsx';

// 히어로를 지나면 위에서 내려오는 카운트다운 바(데스크톱)
export function PinBar({ cd, visible }) {
  const units = [
    [cd.d, '일'],
    [cd.h, '시간'],
    [cd.m, '분'],
    [cd.s, '초'],
  ];
  return (
    <div className={visible ? 'pin on' : 'pin'} role="region" aria-label="행사까지 남은 시간" inert={visible ? undefined : ''}>
      <div className="pin-box">
        <span className="pill pin-dday">D-{cd.dday}</span>
        <span className="pin-label">개봉까지</span>
        <span className="pin-units">
          {units.map(([num, label]) => (
            <span key={label} className="pin-unit">
              <span className="pin-num">{num}</span>
              <span className="pin-u">{label}</span>
            </span>
          ))}
        </span>
        <ApplyButton className="cta-pin" />
      </div>
    </div>
  );
}

// 모바일 화면 아래에 늘 붙어 있는 바
export function MobileBar({ cd }) {
  return (
    <div className="mbar" role="region" aria-label="행사까지 남은 시간">
      <span className="mbar-info">
        <span className="mbar-label">개봉까지</span>
        <span className="mbar-time">
          {cd.d}일 {cd.h}:{cd.m}:{cd.s}
        </span>
      </span>
      <ApplyButton className="cta-mbar" />
    </div>
  );
}
