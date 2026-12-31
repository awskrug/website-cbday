// CB Day 2027 홈페이지의 내용은 모두 이 파일에서 고친다.

export const EVENT = {
  date: '2027-01-16', // KST
  start: '13:00',
  end: '18:00',
  weekdayKo: '토요일',
  // 참가 신청 링크. 비어 있으면 모든 신청 버튼이 "신청 준비 중"으로 표시된다.
  applyUrl: 'https://event-us.kr/awskrug/event/142749',
};

// 2026 값 그대로다. 2027 장소가 확정되면 고친다.
export const VENUE = {
  name: 'CENTER FIELD', // 큰 글씨용(대문자)
  nameEn: 'Center Field',
  nameKo: '센터필드',
  city: '서울',
  cityEn: 'SEOUL', // 장소 카드의 도장
  floor: 'EAST 18층',
  address: '서울특별시 강남구 테헤란로 231',
  subway: ['역삼역 8번 출구 도보 약 5분 거리', '선릉역 5번 출구 도보 약 12분 거리'],
  bus: '역삼역 주변 다양한 버스 정차',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=%EC%84%BC%ED%84%B0%ED%95%84%EB%93%9C',
};

export const FAQ = [
  {
    q: '행사장에 주차가 가능한가요?',
    a: '따로 주차 지원을 제공하고 있지 않습니다. 가급적 대중교통을 이용해 주시면 감사하겠습니다.',
  },
  {
    q: '행사 당일 현장등록이 가능할까요?',
    a: '당일 신청 및 등록은 불가능합니다. 티켓 구매 후 참석해주세요.',
  },
  {
    q: '티켓을 다른 사람에게 양도할 수 있나요?',
    a: '부득이한 사정으로 티켓을 다른 사람에게 양도할 수 있습니다. 양도를 위해서는 티켓 구매자의 개인정보(휴대폰 번호, 양도자의 이름)를 함께 제공해야하며, 행사 당일 전달 받은 구매자의 개인 정보를 통해 입장이 가능합니다. 단, 금전적 거래를 통한 양도(암표, 중고거래 등)가 적발될 경우, 해당 티켓으로의 입장이 제한될 수 있습니다.',
  },
  {
    q: '환불 규정이 있나요?',
    a: '이벤터스 페이지를 통해 환불 요청 부탁드립니다.',
  },
];

// 발표자. 비어 있으면 "발표자 준비 중"이 표시된다.
// 항목 모양: { name: '홍길동', cat: 'Serverless', talk: '발표 제목', bio: '자기소개', abstract: '발표 소개', photo: 'hong-gildong.jpg' }
// abstract는 타임테이블의 "발표 소개"를 누르면 펼쳐진다.
// photo는 src/assets/speakers/ 안의 256×256 JPG 파일 이름이다. 없으면 이름 첫 글자가 보인다.
// cat은 아이콘 이름: Operation, Serverless, Developer Tools, Container, Security, AI Engineering, DB, AI, Community
// keynote: true면 카드에 Keynote 표시가 붙는다.
export const BUILDERS = [
  {
    name: '김동일',
    cat: 'Serverless',
    talk: 'SDD에서 Agent Team까지, Kiro Crew 기반 멀티 AI 자동화 여정',
    bio: '소형가전 전문업체에서 백엔드 엔지니어로 활동 중인 Serverless CB입니다.',
    abstract: 'SDD기반의 AI-DLC를 통해 개발 수명 주기를 자동화 하는 단계부터 멀티 AI Tool 기반 Agent Team으로 발전하는 과정을 공유합니다.',
    photo: 'kim-dongil.jpg',
  },
  {
    name: '이병호',
    cat: 'Container',
    talk: 'AWS 컨테이너 서비스의 신기능 알아보기',
    bio: '스타트업 씨드앤의 데브옵스 엔지니어로 인프라 및 CI/CD를 담당하고 있습니다. AWS Community Builder이자 AWSKRUG 오거나이저로 활동하고 있습니다.',
    abstract: 're:Invent 2026 EKS·ECS 신기능 리캡 — EKS Auto Mode Resource Optimization(프리뷰)과 ECS Managed Instances의 Nitro Sandbox를 중심으로 “비용은 자동으로 줄이고, 격리는 더 강하게” 바뀐 점을 알아봅니다.',
    photo: 'lee-byeongho.jpg',
  },
  {
    name: '김선우',
    cat: 'Container',
    talk: 'AWS Emulator로 요금 걱정없이 내 PC에서 먼저 재현',
    bio: '개발자를 거쳐 Devops Engineer를 지나 현재는 클라우드 네이티브 강의 활동을 하고 있습니다. 컨테이너 CB로서 특히 ECS를 좋아합니다.',
    abstract: '클라우드에 배포하지 않고 내 컴퓨터만으로 AWS를 테스트하는 AWS Emulator는 2026년 11월에 공개된 로컬 API Emulator로 200개 이상 서비스를 흉내 냅니다. 사이드 프로젝트 부터 굵직한 서비스까지 내 PC만으로 구현해내고 비용 조차 걱정할 필요없는 기능을 안내하고 직접 배포하는 방식으로 공유하고자 합니다.',
    photo: 'kim-seonwoo.jpg',
  },
  {
    name: '배진수',
    cat: 'Developer Tools',
    talk: '코드 리뷰를 넘어, 프로덕트 리뷰로',
    bio: '글로벌 스타트업에서 프로덕트 엔지니어로 일하고 있습니다.',
    abstract: '코드 리뷰를 승인하기 전, 변경된 소프트웨어를 직접 사용해 보셨나요? AWS Amplify Gen 3를 활용해 기존 백엔드는 그대로 유지하면서도 PR마다 제품을 직접 경험하고 검증할 수 있는 Preview 환경을 구축하는 방법을 소개합니다. 더불어 프로덕트 엔지니어링 관점에서 Preview가 갖는 의미를 이야기합니다.',
    photo: 'bae-jinsu.jpg',
  },
  {
    name: '송승호',
    cat: 'AI Engineering',
    talk: 'Secure by design: 처음부터 안전하게 AWS AI Application 구축해보기',
    bio: '고려대학교 정보보호대학원에서 AI Security를 연구하고 있습니다.',
    abstract: 'Secure by Design 철학이 AWS의 AI Application 시스템에 어떻게 스며들었는지 살펴봅니다. 그리고 그 위에 쌓아 올린 AWS의 다양한 AI 보안 기술과 통제 수단을 통해 실제 AI 애플리케이션을 어떻게 안전하게 구축하고 운영할 수 있는지 알아봅니다.',
    photo: 'song-seungho.jpg',
  },
  {
    name: '임지훈',
    cat: 'AI Engineering',
    talk: '비싼 GPU, 제대로 활용하고 계신가요? - Amazon EKS에서 AI 워크로드 최적화',
    bio: 'GS Neotek에서 AI Research Engineer로 일하고 있습니다. Kubernetes 기반 GPU 인프라와 Inference engineering에 관심이 많습니다.',
    abstract: 'GPU 활용률을 높이면서도 급증하는 트래픽에 낮은 응답 지연을 유지하려면 어떻게 해야 할까요? AWS re:Invent 2026에서 소개된 DRA 기반 GPU 공유, Karpenter를 활용한 동적 자원 관리, 모델 로딩 및 추론 최적화 전략을 살펴봅니다. 또한 직접 GPU 플랫폼을 구축하며 경험한 기술적 고민과 인사이트를 공유합니다.',
    photo: 'lim-jihun.jpg',
  },
  {
    name: '문재승',
    cat: 'Container',
    talk: '대시보드 대신 AI에게 묻는 운영 re:Invent로 보는 AI 시대의 Observability',
    bio: '뱅크샐러드에서 DevOps 엔지니어로 일하고 있습니다. AWS Community Container Builder 입니다.',
    abstract: '대시보드 대신 "이 서비스 왜 이래?"라고 묻는 운영. re:Invent COP304를 바탕으로 텔레메트리 중앙화부터 CloudWatch Omni, DevOps Agent까지 AI 시대 관측과 운영의 변화를 소개합니다.',
    photo: 'moon-jaeseung.jpg',
  },
  {
    name: '최영훈',
    cat: 'AI Engineering',
    talk: 're:Invent에서 막 도착한 AWS Continuum, 먼저 열어보기',
    bio: '메가존클라우드 기술지원 엔지니어이자 AWS Ambassador, Community Builder(AI Engineering)로, AI Agent 기반 운영에 관심이 많습니다.',
    abstract: 're:Invent 2026에서 공개된 AWS Continuum 신기능을 게이트 프리뷰로 직접 써본 후기입니다. 데모 에이전트를 대상으로 탐지, 공급망 검증, 위협 대응이 실제로 어떻게 동작하는지 공유합니다.',
    photo: 'choi-younghun.jpg',
  },
  {
    name: '송상병',
    cat: 'AI Engineering',
    talk: 'Amazon Bedrock Gateway, 기존 LLM Gateway와 무엇이 다른가?',
    bio: 'MSP 기업에서 솔루션 아키텍트 업무를 맡고 있습니다. GenAI 전반으로 관심이 많습니다.',
    abstract: '2026년의 LLM Gateway를 돌아보고, 2027년에 시작될 Bedrock Gateway 를 알아봅니다.',
    photo: 'song-sangbyung.jpg',
  },
];

export const HEROES = [
  {
    name: '변규현',
    cat: 'Serverless',
    talk: 'Serverless로 엔터프라이즈 노트 앱 만들기',
    bio: 'AWS Serverless Hero 변규현입니다. 개인 노트와 팀 공동 편집을 한곳에서 지원하는 노트 앱 Notiker를 만들고 있습니다.',
    abstract: '혼자 쓰던 노트를 팀과 함께 쓰고 싶어 Notiker를 만들었습니다. Lambda Web Functions로 동시 요청을 처리하고 DynamoDB Streams로 저장과 검색 색인을 분리한 이유를 소개합니다. 이어 Terraform으로 네 리전에 배포하고 S3와 Athena로 서비스 사용량을 분석하는 과정을 보여 드립니다.',
    photo: 'byun-kyuhyun.jpg',
  },
  {
    name: '박상운',
    cat: 'Serverless',
    talk: '리인벤트 기조연설로 살펴보는 AI가 슈퍼유저인 시대',
    bio: '메가존클라우드의 AI Architect에서 고객의 수요를 AI Agent 기반으로 해결합니다.',
    abstract: 'AWS의 기조연설에서 맷 가먼 AWS CEO는 AI가 이제 AWS의 슈퍼유저라고 선언했습니다. 이러한 시대를 AWS는 어떻게 바라보고 있고, 어떻게 준비하고 있는지 기조연설의 내용을 기반으로 살펴보겠습니다.',
    photo: 'park-sangwoon.jpg',
    keynote: true,
  },
  {
    name: '이상현',
    cat: 'Serverless',
    talk: 'Lambda MicroVM으로 안전한 에이전트를 serverless로 만들기',
    bio: 'AWS Serverless Hero / 스타트업 창업자 입니다. https://www.mirror.work/ 를 만들었고, 지금은 기업들의 AI도입을 돕고 있습니다.',
    abstract: '에이전트를 만들기 위해선 코딩이 가능한 sandbox 환경이 필수입니다. 이번 발표에서는 Lambda MicroVM을 활용해, 압도적으로 싼 가격으로 안전한 에이전트 sandbox를 serverless로 만드는 방법에 대해 알아봅니다.',
    photo: 'lee-sanghyun.jpg',
  },
];

// 트랙. 타임테이블 머리글은 "TRACK A · BUILDER EDITION", 모바일 탭은 "A · Builder"로 보인다.
export const TRACKS = [
  { id: 'A', name: 'Builder Edition', short: 'Builder', desc: 'AI로 일하는 빌더' },
  { id: 'B', name: 'Performance Edition', short: 'Performance', desc: 'AI 인프라 & 플랫폼' },
  { id: 'C', name: 'Secure Edition', short: 'Secure', desc: 'AI 시대의 운영 · 보안 · 트렌드' },
];

// 트랙 세션 한 칸. 발표 제목과 분야는 위 발표자 목록에서 가져온다.
// 분야 뒤에 히어로는 Hero, 빌더는 CB를 붙인다. 예: 변규현 · Serverless Hero, 김동일 · Serverless CB
function session(name) {
  const hero = HEROES.find((x) => x.name === name);
  const s = hero ?? BUILDERS.find((x) => x.name === name);
  if (!s) throw new Error(`타임테이블의 발표자 "${name}"가 BUILDERS/HEROES에 없습니다.`);
  return { title: s.talk, by: `${s.name} · ${s.cat} ${hero ? 'Hero' : 'CB'}`, abstract: s.abstract };
}
// 키노트. 제목 앞에 "오프닝 & 키노트:"가 붙고, 소개 버튼은 "키노트 소개"로 보인다.
function keynote(name) {
  const s = session(name);
  return { ...s, title: `오프닝 & 키노트: ${s.title}`, aboutLabel: '키노트 소개' };
}
// 발표자 공개 전이라 제목과 소개만 먼저 올린 세션. 발표자 카드는 없다.
const TITLE_ONLY_HERO = {
  title: '제 에이전트, 그린라이트인가요? 촉 말고 증명으로 답하는 자동추론',
  by: 'AWS Hero · 추후 공개',
  abstract: 'AI에게 일을 맡기려니 사고 칠까 봐 걱정되시죠? 시험 문제 몇 개를 잘 풀었다고 늘 잘하는 건 아니니까요. 자동추론은 "규칙이 깨지는 경우가 하나라도 있을까?"를 끝까지 따져 보는 기술입니다. 이 기술로 AI가 지킬 규칙을 점검하고, 어기면 막아 주는 AWS Greenlight를 직접 써 보고 좋은 점과 아쉬운 점을 들려드립니다.',
};

// 타임테이블. 비어 있으면 "타임테이블 준비 중"이 표시된다.
// 전체 세션: { time: '13:00 ~ 13:50', title: '소개 및 기조 연설', by: '홍길동 · Operation' }
// 한 줄에 여럿: { time: '13:00 ~ 13:50', parts: [keynote('홍길동'), { title: '패널톡', by: '가 · 나 · 다' }] }
// 휴식:     { time: '13:50 ~ 14:00', title: '휴식', isBreak: true }
// 3트랙:    { time: '14:00 ~ 14:30', tracks: [session('홍길동'), session('김철수'), session('이영희')] }
export const SLOTS = [
  { time: '12:30 ~ 13:00', title: '입장 및 등록', isBreak: true },
  // 한 줄 안에 키노트와 패널톡이 함께 있다
  {
    time: '13:00 ~ 13:50',
    parts: [keynote('박상운'), { title: '히어로 패널톡', by: '유정열 · 박태성 · 변규현' }],
  },
  { time: '13:50 ~ 14:00', title: '휴식', isBreak: true },
  { time: '14:00 ~ 14:30', tracks: [session('김동일'), session('송상병'), session('송승호')] },
  { time: '14:30 ~ 14:45', title: '휴식', isBreak: true },
  { time: '14:45 ~ 15:15', tracks: [session('변규현'), TITLE_ONLY_HERO, session('이상현')] },
  { time: '15:15 ~ 16:00', title: '긴 휴식: 간식 & CB Hub', isBreak: true },
  { time: '16:00 ~ 16:30', tracks: [session('김선우'), session('이병호'), session('최영훈')] },
  { time: '16:30 ~ 16:45', title: '휴식', isBreak: true },
  { time: '16:45 ~ 17:15', tracks: [session('배진수'), session('임지훈'), session('문재승')] },
  { time: '17:15 ~ 17:50', title: '퀴즈 세션' },
  { time: '17:50 ~ 18:00', title: '마무리' },
];
