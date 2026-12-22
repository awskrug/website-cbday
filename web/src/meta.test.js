// 링크를 공유했을 때(Slack, 카카오톡 등) 미리보기 이미지가 뜨도록 하는 메타 태그 검사
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(resolve(here, '..', 'index.html'), 'utf8');
const meta = (attr, key) => html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1];

describe('링크 미리보기 메타 태그', () => {
  it('og:image는 전체 URL로 저장소 최상위 og.png를 가리킨다', () => {
    expect(meta('property', 'og:image')).toBe('https://cbday.awskr.org/og.png');
    expect(meta('property', 'og:url')).toBe('https://cbday.awskr.org/');
    expect(meta('name', 'twitter:card')).toBe('summary_large_image');
  });

  it('og.png는 1200×630 PNG이고 메타 태그의 크기와 같다', () => {
    const png = readFileSync(resolve(here, '..', '..', 'og.png'));
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    expect(meta('property', 'og:image:width')).toBe('1200');
    expect(meta('property', 'og:image:height')).toBe('630');
  });
});
