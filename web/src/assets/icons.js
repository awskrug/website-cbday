import Operation from './icon-operation.svg';
import Serverless from './icon-serverless.svg';
import DevTools from './icon-devtools.svg';
import Container from './icon-container.svg';
import Security from './icon-security.svg';
import AIEngineering from './icon-ai-engineering.svg';
import DB from './icon-db.svg';
import AI from './icon-ai.svg';
import Community from './icon-community.svg';
import Extra1 from './icon-extra-1.svg';
import Extra2 from './icon-extra-2.svg';
import Extra3 from './icon-extra-3.svg';
import Extra4 from './icon-extra-4.svg';

// 발표자 카드의 분야 아이콘. data.js의 cat 값이 키다.
export const CATEGORY_ICONS = {
  Operation,
  Serverless,
  DevTools,
  'Developer Tools': DevTools,
  Container,
  Security,
  'AI Engineering': AIEngineering,
  DB,
  AI,
  Community,
};

// 상자에서 튀어나오는 아이콘에만 쓰는 것들
export const EXTRA_ICONS = { Extra1, Extra2, Extra3, Extra4 };
