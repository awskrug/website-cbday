import { EVENT } from '../data.js';

export default function ApplyButton({ className = '', url = EVENT.applyUrl, children = '참가 신청' }) {
  if (url) {
    return (
      <a className={`cta ${className}`} href={url} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={`cta cta-off ${className}`} disabled>
      신청 준비 중
    </button>
  );
}
