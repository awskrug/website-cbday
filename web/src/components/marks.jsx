// 상자에 찍힌 취급 표시(이쪽이 위, 깨지기 쉬움, 습기 주의) 아이콘
const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };

export function ArrowsUp({ size = 44, color, strokeWidth = 4 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" {...base} stroke={color || 'currentColor'} strokeWidth={strokeWidth} aria-hidden="true">
      <path d="M14 56h36" />
      <path d="M22 46V12M14 20l8-8 8 8" />
      <path d="M42 46V12M34 20l8-8 8 8" />
    </svg>
  );
}

export function Glass({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" {...base} strokeWidth="4" aria-hidden="true">
      <path d="M20 6h24v16a12 12 0 0 1-24 0z" />
      <path d="M30 8l4 7-4 6" />
      <path d="M32 34v20M22 58h20" />
    </svg>
  );
}

export function Umbrella({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" {...base} strokeWidth="4" aria-hidden="true">
      <path d="M8 34a24 22 0 0 1 48 0z" />
      <path d="M32 34v16a5 5 0 0 1-10 0" />
      <path d="M14 4v6M32 2v6M50 4v6" />
    </svg>
  );
}

export function ReplayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth="2.4" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}
