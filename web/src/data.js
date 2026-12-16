// CB Day 2027 홈페이지의 내용은 모두 이 파일에서 고친다.

export const EVENT = {
  date: '2027-01-16', // KST
  start: '13:00',
  end: '18:00',
  weekdayKo: '토요일',
  // 참가 신청 링크. 비어 있으면 모든 신청 버튼이 "신청 준비 중"으로 표시된다.
  applyUrl: '',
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
// 항목 모양: { name: '홍길동', cat: 'Serverless', bio: '소개 문장', talk: '발표 제목' }
// cat은 아이콘 이름: Operation, Serverless, DevTools, Container, Security, AI Engineering, DB, AI, Community
export const BUILDERS = [];
export const HEROES = [];

// 타임테이블. 비어 있으면 "타임테이블 준비 중"이 표시된다.
// 전체 세션: { time: '13:00 ~ 13:50', title: '소개 및 기조 연설', by: '홍길동 · Operation' }
// 휴식:     { time: '13:50 ~ 14:00', title: '휴식', isBreak: true }
// 3트랙:    { time: '14:00 ~ 14:35', tracks: [{ title, by }, { title, by }, { title, by }] }
// 제목에 "리인벤트"가 들어가면 RE:INVENT RECAP 배지가 붙는다.
export const SLOTS = [];
