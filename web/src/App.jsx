import { useEffect, useState } from 'react';
import { EVENT } from './data.js';
import { eventStartMs, getCountdown } from './lib/countdown.js';
import { useNow } from './hooks/useNow.js';
import { MobileBar, PinBar } from './components/CountdownBars.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Overview from './components/Overview.jsx';
import Speakers from './components/Speakers.jsx';
import Schedule from './components/Schedule.jsx';
import Venue from './components/Venue.jsx';
import Faq from './components/Faq.jsx';
import CountdownSection from './components/CountdownSection.jsx';
import Footer from './components/Footer.jsx';

const START = eventStartMs(EVENT.date, EVENT.start);

export default function App() {
  const now = useNow();
  const cd = getCountdown(START, now);
  const [pinned, setPinned] = useState(false);

  // 히어로가 화면에서 벗어나면 상단 카운트다운 바를 내린다.
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div className="page flute mpad">
      <MobileBar cd={cd} />
      <PinBar cd={cd} visible={pinned} />
      <Header dday={cd.dday} />
      <Hero />
      <Marquee />
      <Overview />
      <Speakers />
      <Schedule />
      <Venue />
      <Faq />
      <CountdownSection cd={cd} />
      <Footer />
    </div>
  );
}
