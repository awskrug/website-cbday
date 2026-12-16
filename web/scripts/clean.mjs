// 저장소 최상위의 이전 빌드 결과(index.html, assets/)만 지운다.
import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
for (const name of ['index.html', 'assets']) {
  rmSync(resolve(root, name), { recursive: true, force: true });
}
