import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import HomeGuide from '@/components/HomeGuide';
import { pageInfo, school } from './siteInfo';
import { booking, headline, promiseLine } from '@/components/brand';

export const metadata = pageInfo('/');

export default function HomePage() {
  return (
    <div className="debut-home">
      <section className="debut-hero" aria-labelledby="debut-title">
        <div className="debut-wrap hero-layout">
          <div>
            <p className="debut-label">DEBUT LANGUAGE SCHOOL</p>
            <h1 id="debut-title">{headline},<br/><span>{promiseLine}</span></h1>
            <p className="hero-copy">수업에서 이해한 문장을 완성학습에서 직접 써 보고,<br className="hidden sm:block"/> 스공셀테로 혼자 말할 수 있는지 확인합니다.</p>
            <div className="debut-actions">
              <a className="debut-primary" href={booking} target="_blank" rel="noopener noreferrer"><CalendarDays size={18}/>레벨테스트 예약</a>
              <Link className="debut-secondary" href="/why-debut#wheel">데뷰 학습법<ArrowRight size={16}/></Link>
            </div>
            <p className="mt-5 text-sm text-slate-600">목동 · 신정동　신목초 · 목동초 · 목일중 · 목동중</p>
          </div>
          <div className="study-desk">
            <div className="study-note">
              <div className="flex items-center justify-between gap-2 text-xs font-bold tracking-wider text-blue-900"><span>DEBUT　/　스터디카드</span><span>01</span></div>
              <p className="mt-5 text-sm text-slate-600">영어로 먼저 말해 보세요.</p>
              <p className="my-2 text-xl font-bold">그녀는 이곳에 3년째 살고 있어요.</p>
              <details className="note-answer">
                <summary><span>정답 확인</span><span>정답 가리기</span></summary>
                <p lang="en">She has lived here <strong>for three years.</strong></p>
                <p className="text-sm">기간 앞에는 <b>for</b>를 써요.</p>
              </details>
            </div>
          </div>
        </div>
      </section>
      <HomeGuide />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(school) }} />
    </div>
  );
}
