import { EVENT, VENUE } from '../data.js';

// 캔버스의 바코드 막대 폭(px). 짝수 번째만 칠한다.
// 막대와 빈칸 너비(px)를 번갈아 적는다. 짝수 칸이 막대.
const BARS = [
  3, 3, 1, 2, 1, 1, 2, 2, 3, 3, 1, 2, 4, 2, 3, 2, 1, 3, 1, 1, 2, 1, 2, 1, 3, 2, 4, 1, 3, 3, 2, 2, 4, 3, 4, 2, 4, 1, 4, 2, 4,
  3, 3, 1, 2, 3, 1, 2, 1, 1, 2, 2, 4, 2, 4, 1, 2, 2, 3, 3, 2, 3, 2, 2, 2, 2, 1, 3, 1, 3, 1, 2, 4, 2, 1, 2, 3,
];

export default function Venue({ venue = VENUE }) {
  return (
    <section id="venue">
      <div className="wrap venue-inner">
        <div className="venue-copy">
          <p className="tag">LOCATION</p>
          <h2 className="h2-big">VENUE</h2>
          <h3 className="venue-h3">{venue.name}</h3>
          <p className="venue-addr">
            {venue.address}
            <br />
            {venue.nameKo} {venue.floor}
          </p>
          <div>
            <a className="cta cta-map" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
              구글 지도 보기
            </a>
          </div>
        </div>
        <div className="venue-card-wrap" data-reveal>
          <div className="tape venue-tape" aria-hidden="true" />
          <div className="paper-card">
            <div className="venue-card-head">
              <span className="venue-card-title">DESTINATION</span>
              <span className="venue-card-sub">받는 곳</span>
            </div>
            <div className="venue-rows">
              <div className="venue-row">
                <span className="venue-row-label">장소</span>
                <span className="venue-row-value">
                  {venue.nameEn}
                  <br />
                  {venue.nameKo} {venue.floor}
                </span>
              </div>
              <div className="venue-row">
                <span className="venue-row-label">지하철</span>
                <span className="venue-row-value">
                  {venue.subway.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </span>
              </div>
              <div className="venue-row">
                <span className="venue-row-label">버스</span>
                <span className="venue-row-value">{venue.bus}</span>
              </div>
            </div>
            <div className="venue-card-foot">
              <div className="barcode" aria-hidden="true">
                <div className="barcode-bars">
                  {BARS.map((w, i) => (
                    <div key={i} style={{ width: `${w}px`, background: i % 2 ? 'transparent' : '#231F1C' }} />
                  ))}
                </div>
                <span className="barcode-code">CBDAY-KR-2027</span>
              </div>
              <div className="stamp venue-stamp" aria-hidden="true">
                <span className="stamp-big">{venue.cityEn}</span>
                <span className="stamp-rule" />
                <span className="stamp-small">{EVENT.date.slice(0, 7).replace('-', '.')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
