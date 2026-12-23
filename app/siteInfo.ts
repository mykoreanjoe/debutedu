import type { Metadata } from 'next';

export const origin = 'https://www.debutedu.com';
export const brand = '목동데뷰영어';
const pages = {
  '/': ['목동·신정동 영어학원 데뷰 | 가장 완성도 높은 영어', '서울 양천구 신정동 데뷰 영어학원은 수업 후 완성학습과 셀프테스트로 배운 문장을 직접 쓰고 말하도록 지도합니다. 초등·중등·고등 과정과 시간표를 확인하고 레벨테스트를 예약하세요.'],
  '/curriculum': ['초등·인텐시브·중등 영어 과정과 레벨', '초등 영어부터 중등 내신까지 과정별 레벨과 교재, 수업 방법을 비교하고 우리 아이에게 맞는 반을 찾아보세요.'],
  '/why-debut': ['데뷰 학습법과 스공셀테', '한 문장으로 수업, 완성학습, 스공셀테를 체험하고 스터디북과 스터디카드로 복습하는 방법을 확인하세요.'],
  '/timetable': ['초등·중등·고등 수업 시간표와 완성학습', '초등 정규반, 초등 인텐시브, 중등과 고등 과정의 수업 요일과 시간, 수요 클리닉과 완성학습 시간을 안내합니다.'],
  '/story': ['원장 인사말과 교육 철학', '최고의 나를 완성하자. 데뷰 영어학원의 교육철학과 아이가 스스로 공부하는 힘을 기르는 과정을 소개합니다.'],
  '/reviews': ['영어 수업과 학습 관리 후기', '데뷰 학부모가 전하는 개별 학습 관리, 영어 수업과 자녀의 학습 습관 변화에 관한 후기를 읽어 보세요.'],
  '/debutian': ['학생 성장 이야기와 데뷰인', '꾸준한 학습을 격려하는 데뷰 카드, 챔피언과 데뷰인 선정 기준을 소개합니다.'],
  '/news': ['학사일정과 학원 소식', '데뷰 영어학원의 월별·주별 학사일정을 확인하고 공식 네이버 블로그에서 새 소식을 만나 보세요.'],
  '/debut-day': ['데뷰데이 행사와 멘토링', '영어 말하기와 글쓰기 대회, 학부모 강연과 진로 멘토링 등 데뷰데이 프로그램을 소개합니다.'],
  '/partners': ['교육 파트너 소개', '데뷰 영어학원과 함께하는 교육 기관의 수업 분야와 위치, 연락처를 확인하세요.'],
  '/study-room': ['데뷰 온라인 학습관 · 학습 지도와 학부모 체험', '재원생은 학습 지도를 열고, 학부모님은 보카365, 수능배경지식365, ORT365를 체험할 수 있습니다.'],
  '/community': ['같이완성 커뮤니티', '데뷰 학생을 위한 학습 정보 공유와 질문 공간입니다.'],
} as const;

export const publicPaths = Object.keys(pages).filter(path => !['/community','/study-room'].includes(path));

export function pageInfo(path: keyof typeof pages): Metadata {
  const [label,description] = pages[path];
  const title = path === '/' ? label : label + ' | ' + brand;
  const url = origin + path;
  return {
    title: { absolute:title }, description,
    alternates: { canonical:url },
    robots: { index: publicPaths.includes(path), follow:true },
    openGraph: { type:'website', locale:'ko_KR', siteName:brand, title, description, url, images:[{url:origin+'/debutlogo.png',alt:brand}] },
    twitter: {card:'summary',title,description,images:[origin+'/debutlogo.png']},
  };
}

export const school = {
  '@context':'https://schema.org', '@type':'EducationalOrganization',
  '@id':origin+'/#school', name:'데뷰 영어학원', alternateName:[brand,'DEBUT LANGUAGE SCHOOL'],
  description:pages['/'][1], url:origin+'/', logo:origin+'/debutlogo.png', telephone:'+82-2-6952-1131',
  address:{'@type':'PostalAddress',addressCountry:'KR',addressRegion:'서울특별시',addressLocality:'양천구',streetAddress:'신목로 38 202호'},
  sameAs:['https://blog.naver.com/ourdebut'],
};
