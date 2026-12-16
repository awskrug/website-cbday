import { useCallback, useEffect, useRef, useState } from 'react';
import { CATEGORY_ICONS, EXTRA_ICONS } from '../assets/icons.js';
import boxFace from '../assets/box-face.png';
import boxLabel from '../assets/box-label.svg';
import { ReplayIcon } from './marks.jsx';

// 상자에서 튀어나오는 아이콘. 위치·회전·궤적은 캔버스 값 그대로.
// [아이콘, 모바일에서 숨김, left, top, 크기, 회전, 떠다니는 x/y, 튀어나오기 전 위치 x/y, 지연(팝, 떠다님), 길이(떠다님)]
const I = CATEGORY_ICONS;
const X = EXTRA_ICONS;
const ICONS = [
  [I.Serverless, false, 20, 30, 58, -12, 10, -14, 251, 91, '1.70s,2.30s', '6.2s'],
  [I.Operation, true, 60, 170, 48, -8, 10, -8, 216, -44, '1.88s,2.48s', '5.6s'],
  [I.DevTools, false, 8, 300, 54, 8, 12, -10, 265, -177, '1.72s,2.32s', '6.8s'],
  [I.Security, false, 70, 430, 46, -14, -10, -12, 207, -303, '1.90s,2.50s', '5.4s'],
  [I.AI, false, 150, 40, 44, 10, -8, -10, 128, 88, '1.75s,2.35s', '5.1s'],
  [X.Extra3, true, 156, 316, 56, 4, 12, -9, 116, -194, '1.93s,2.52s', '7.7s'],
  [X.Extra4, true, 176, 440, 46, -12, -8, -12, 101, -313, '1.77s,2.38s', '6.0s'],
  [I['AI Engineering'], false, 398, 22, 58, -6, 12, -8, -127, 99, '1.95s,2.55s', '7.4s'],
  [I.Container, false, 528, 60, 50, 14, -10, -12, -253, 65, '1.80s,2.40s', '5.8s'],
  [X.Extra1, true, 410, 160, 48, 8, -9, -11, -134, -34, '1.98s,2.58s', '6.6s'],
  [X.Extra2, true, 540, 226, 46, -10, 8, -12, -263, -99, '1.82s,2.42s', '7.1s'],
  [I.DB, true, 520, 380, 50, 6, -10, 10, -245, -255, '2.00s,2.60s', '6.4s'],
  [I.Community, false, 396, 452, 60, 6, -12, -16, -126, -300, '1.85s,2.45s', '7.9s'],
];

const PANEL = { width: '130px', height: '130px' };
const Face = ({ color }) => <i className="fc" style={{ background: color }} />;

export default function BoxStage({ run, setRun }) {
  const sceneRef = useRef(null);
  const zoomRef = useRef(1);
  const timerRef = useRef(0);
  const [drop, setDrop] = useState(330);
  const [fit, setFit] = useState({ z: 1, w: 0 });

  // 상자가 떨어질 높이: 보이는 벨트(데스크톱 .belt, 모바일 .minibelt)의 윗면까지
  const measure = useCallback(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const hero = scene.closest('#top');
    const belt = [...hero.querySelectorAll('.minibelt, .belt')].find((el) => el.offsetParent !== null);
    if (!belt) return;
    const d = Math.round((belt.getBoundingClientRect().top + 12 - scene.getBoundingClientRect().top) / zoomRef.current - 280);
    setDrop(d);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    const wrap = document.getElementById('stagewrap');
    let ro;
    let t = 0;
    if (wrap && 'ResizeObserver' in window) {
      ro = new ResizeObserver(([entry]) => {
        const w = entry.contentRect.width;
        const z = Math.min(1, Math.round((w / 520) * 100) / 100);
        if (z > 0) {
          zoomRef.current = z;
          setFit((prev) => (prev.z === z && prev.w === w ? prev : { z, w }));
          clearTimeout(t);
          t = setTimeout(measure, 60);
        }
      });
      ro.observe(wrap);
    }
    return () => {
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
      clearTimeout(t);
      clearTimeout(timerRef.current);
    };
  }, [measure]);

  const replay = () => {
    measure();
    setRun(false);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setRun(true), 60);
  };

  const shift = fit.w && fit.z < 1 ? `${Math.round((fit.w - 600 * fit.z) / 2 / fit.z)}px` : '0px';

  return (
    <div id="stagewrap">
      <div className="stage" style={{ zoom: fit.z, marginLeft: shift }}>
        <div ref={sceneRef} className={run ? 'scene run' : 'scene'} aria-hidden="true" style={{ '--drop': `${drop}px` }}>
          <div className="rig">
            <div className="pn" style={{ left: '130px', top: '130px', ...PANEL }}>
              <Face color="#231F1C" />
              <img src={boxFace} alt="" style={{ position: 'absolute', left: '11px', top: '45px', width: '108px' }} />
              <div className="pn uXn" style={{ left: 0, bottom: '100%', ...PANEL, transformOrigin: 'center bottom', animationDelay: '1.56s' }}>
                <Face color="#FFFFFF" />
              </div>
              <div className="pn uG" style={{ right: '100%', top: 0, ...PANEL, transformOrigin: 'right center', animationDelay: '1.86s' }}>
                <Face color="#D1006F" />
              </div>
              <div className="pn uXp" style={{ left: 0, top: '100%', ...PANEL, transformOrigin: 'center top', animationDelay: '1.94s' }}>
                <Face color="#8A6440" />
                <img src={boxLabel} alt="" style={{ position: 'absolute', left: '12px', top: '54px', width: '106px' }} />
                <div className="pn uY" style={{ left: '100%', top: 0, ...PANEL, transformOrigin: 'left center', animationDelay: '2.22s' }}>
                  <Face color="#D1006F" />
                </div>
                <div className="pn uXp" style={{ left: 0, top: '100%', ...PANEL, transformOrigin: 'center top', animationDelay: '2.30s' }}>
                  <Face color="#231F1C" />
                </div>
              </div>
            </div>
          </div>
          {ICONS.map(([src, opt, left, top, size, r, fx, fy, dx, dy, delay, dur], i) => (
            <img
              key={i}
              className={opt ? 'ico opt' : 'ico'}
              src={src}
              alt=""
              style={{
                left: `${left}px`,
                top: `${top}px`,
                width: `${size}px`,
                height: `${size}px`,
                '--r': `${r}deg`,
                '--fx': `${fx}px`,
                '--fy': `${fy}px`,
                '--dx': `${dx}px`,
                '--dy': `${dy}px`,
                animationDelay: delay,
                animationDuration: `.6s,${dur}`,
              }}
            />
          ))}
        </div>
        <button type="button" className="replay" onClick={replay}>
          <ReplayIcon />
          상자 다시 열기
        </button>
      </div>
      <div className="minibelt" aria-hidden="true">
        <div className="minibelt-top" />
        <div className="minibelt-roll" />
        <div className="minibelt-stripe" />
      </div>
    </div>
  );
}
