import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// vitest globals를 켜지 않았으므로 테스트마다 렌더한 화면을 직접 치운다.
afterEach(cleanup);
