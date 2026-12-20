const ITEMS = [
  'UNBOXING RE:INVENT',
  '12월 라스베이거스에서 온 선물, 1월 대개봉',
  'AWS COMMUNITY BUILDERS DAY KOREA 2027',
  'NEW FEATURES INSIDE',
];

export default function Marquee() {
  // 두 번 이어 붙여 -50%까지 흘리면 끊김 없이 돈다.
  return (
    <div className="strip" aria-hidden="true" data-pausable>
      <div className="marq">
        {[...ITEMS, ...ITEMS].map((text, i) => (
          <span key={i} className="marq-item">
            {text}
            <span className="marq-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
