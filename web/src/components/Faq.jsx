import { FAQ } from '../data.js';
import { Umbrella } from './marks.jsx';

export default function Faq() {
  return (
    <section id="faq" className="flute">
      <div className="mark faq-mark" aria-hidden="true">
        <Umbrella />
      </div>
      <div className="wrap faq-inner">
        <h2 className="h2-big">FAQ</h2>
        <div className="faq-list" data-reveal>
          {FAQ.map(({ q, a }, i) => (
            <details key={q} className="faq-item" style={{ '--i': i }}>
              <summary className="faq-q">
                {q}
                <span className="plus" aria-hidden="true">+</span>
              </summary>
              <p className="faq-a">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
