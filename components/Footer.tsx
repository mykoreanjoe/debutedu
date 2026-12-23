import { philosophy, headline, promiseLine } from './brand';
import Link from 'next/link';
import { Phone, MapPin, Edit3, Users, MessageSquare, ShoppingCart } from 'lucide-react'; // 아이콘 추가

const Footer = () => {
  const businessInfo = {
    registrationNumber: "6382호",
    businessNumber: "524-95-01777",
    address: "서울특별시 양천구 신목로 38 202호",
    kakaoTalkUrl: "https://pf.kakao.com/_pGxkPn/chat",
    naverBlogUrl: "https://blog.naver.com/ourdebut",
    levelTestUrl: "https://booking.naver.com/booking/13/bizes/1068331",
    phoneNumber: "02-6952-1131",
  };

  return (
    <footer className="bg-[#102A43] text-gray-300 pt-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">데뷰 영어학원</h3>
          <p className="text-sm">DEBUT LANGUAGE SCHOOL</p><p className="mt-3 font-bold text-white">{headline}, {promiseLine}</p>
          <p className="text-sm mt-2">{philosophy}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">학원 정보</h3>
          <ul className="space-y-2 text-sm">
            <li><Edit3 className="inline-block w-4 h-4 mr-2 text-amber-400" />학원 등록 번호: {businessInfo.registrationNumber}</li>
            <li><ShoppingCart className="inline-block w-4 h-4 mr-2 text-amber-400" />사업자 번호: {businessInfo.businessNumber}</li>
            <li><MapPin className="inline-block w-4 h-4 mr-2 text-amber-400" />주소: {businessInfo.address}</li>
            <li>
              <a href={`tel:${businessInfo.phoneNumber.replace(/-/g, '')}`} className="hover:text-amber-400 transition-colors duration-300 flex items-center">
                <Phone className="inline-block w-4 h-4 mr-2 text-amber-400" />전화번호: {businessInfo.phoneNumber}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">온라인 채널</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href={businessInfo.kakaoTalkUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-300 flex items-center">
                <MessageSquare className="inline-block w-4 h-4 mr-2 text-green-400" /> 카카오톡 채널
              </Link>
            </li>
            <li>
              <Link href={businessInfo.naverBlogUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-300 flex items-center">
                <Users className="inline-block w-4 h-4 mr-2 text-green-400" /> 네이버 블로그
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <nav aria-label="학원 정보 더 보기" className="container mx-auto mt-7 flex flex-wrap gap-x-5 px-4 text-sm">
        {[['원장 인사말','/story'],['학부모 후기','/reviews'],['학생 성장 이야기','/debutian'],['학사일정','/news'],['데뷰데이','/debut-day'],['파트너 소개','/partners']].map(([name,url])=>(
          <Link className="py-3 hover:text-white hover:underline" key={url} href={url}>{name}</Link>
        ))}
      </nav>
      <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} 데뷰 영어학원. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
