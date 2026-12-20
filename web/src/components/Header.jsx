import { useState } from 'react';
import { useCountdown } from '../hooks/useCountdown.js';
import ApplyButton from './ApplyButton.jsx';
import logoDesktop from '../assets/logo-desktop.svg';
import logoMobile from '../assets/logo-mobile.svg';

export const NAV = [
  ['#overview', 'Overview'],
  ['#schedule', 'Schedule'],
  ['#speakers', 'Speakers'],
  ['#venue', 'Venue'],
  ['#faq', 'FAQ'],
];

// D-day 배지만 공용 시계를 구독한다. 헤더 전체는 1초마다 다시 그려지지 않는다.
function Dday({ className, given }) {
  const live = useCountdown().dday;
  return <span className={className}>D-{given ?? live}</span>;
}

export default function Header({ dday }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" aria-label="AWS CB Day Korea 2027 홈">
          <img className="only-d logo-d" src={logoDesktop} alt="AWS CB DAY KOREA 2027" />
          <img className="only-m logo-m" src={logoMobile} alt="AWS CB DAY KOREA 2027" />
        </a>
        <Dday className="only-m pill header-dday-m" given={dday} />
        <button
          type="button"
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label="메뉴"
          aria-expanded={open ? 'true' : 'false'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <nav aria-label="주요 메뉴" className={open ? 'navwrap open' : 'navwrap'}>
          {NAV.map(([href, label]) => (
            <a key={href} className="navlink" href={href} onClick={close}>
              {label}
            </a>
          ))}
          <Dday className="only-d pill header-dday-d" given={dday} />
          <ApplyButton className="cta-header" />
        </nav>
      </div>
    </header>
  );
}
