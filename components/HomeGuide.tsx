import { unstable_cache } from 'next/cache';
import Image from 'next/image';
import { booking } from './brand';
import { courseColors } from './brand';
import PressLink from './PressLink';
import { completionStudy } from '@/components/completionStudy';
import React from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown } from 'lucide-react';

const steps = [
  ['수업', '배운 내용을 자기 말로 정리하고, 막힌 부분을 스터디북에 표시해요.'],
  ['완성학습', completionStudy],
  ['스공셀테', '스스로 공부하고 스스로 테스트해요. 스터디카드의 답을 가리고 말한 뒤, 막힌 문장은 다음 수업에서 함께 풀어요.'],
];

const paths = [
  { title:'초등', goal:'처음 보는 단어를 읽고, 이야기 한 장면을 영어로 말해요.', color:courseColors.elementary, links:[['음절로 단어 읽기','223717075673'],['첫 수업 적응 사례','223681232584'],['파닉스반 소개','223924053006']] },
  { title:'초등 인텐시브', goal:'긴 문장을 끊어 읽고, 배운 문법을 직접 설명해요.', color:courseColors.intensive, links:[['스터디카드 복습 사례','224499359818']] },
  { title:'중등', goal:'목일중·목동중 내신과 모의고사에서 정답의 근거를 찾아요.', color:courseColors.middle, links:[['목일중 기말고사 자료','224472966000']] },
];

export default function HomeGuide() {
  return (
    <div className="break-keep bg-white text-slate-900">
      <section id="wheel" aria-labelledby="wheel-title" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-12 md:py-16">
        <div className="grid items-center gap-7 md:grid-cols-[2fr_3fr] md:gap-12">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-blue-800">
              <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                {['#1e40af','#4f46e5','#818cf8'].map((color,i)=><g key={color} transform={'rotate('+120*i+' 16 16)'}>
                  <path d="M16 4a12 12 0 0 1 12 12" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"/>
                  <path d="M24 14l3 6 5-5z" fill={color}/>
                </g>)}
              </svg>
              DEBUT LEARNING WHEEL
            </p>
            <h2 id="wheel-title" className="mt-3 text-[1.65rem] font-extrabold leading-tight tracking-tight sm:text-4xl">
              어제 막힌 문장,<br/><span className="text-indigo-600">오늘은 혼자 말해요.</span>
            </h2>
            <a href="/why-debut#wheel" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-800 hover:underline">
              한 문장으로 데뷰 학습법 체험하기 <ArrowRight size={16} aria-hidden="true"/>
            </a>
          </div>
          <ol className="relative space-y-5">
            {steps.map(([name,copy],i)=>(
              <li key={name} className="relative flex items-start gap-4">
                {i<2 && <span aria-hidden="true" className="absolute top-9 -bottom-5 left-[17px] border-l-2 border-indigo-100"/>}
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-800 text-sm font-bold text-white">{i+1}</span>
                <div>
                  <h3 className="text-lg font-bold">{name}</h3>
                  <p className="mt-1 text-[15px] leading-6 text-slate-600">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="debut-wrap evidence" aria-labelledby="study-proof">
        <div>
          <p className="debut-label">스터디북과 스터디카드</p>
          <h2 id="study-proof">다시 연습할 문장을 남깁니다.</h2>
          <p className="mt-3 leading-7 text-slate-700">스터디북에 오늘 헷갈린 내용을 적고, 카드 뒷면을 가린 채 설명해 봅니다. 아직 막히면 △를 표시하고 다음 수업에서 선생님과 확인합니다.</p>
          <a className="debut-link" href="/debutian">한 학생의 학습 과정 예시 보기 →</a>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[['mission_checklist_sample','학습 계획표'],['sample_nouns_notes','명사 학습 기록']].map(([file,label])=>(
            <figure key={file}><a href={'/images/studybook_'+file+'.jpg'} target="_blank" rel="noopener noreferrer" aria-label={label+' 크게 보기 (새 창)'}>
              <Image src={'/images/studybook_'+file+'.jpg'} alt={label} width={420} height={320} sizes="(max-width: 767px) 43vw, 240px" className="w-full h-40 md:h-52 object-contain rounded-xl border border-slate-200 bg-slate-50"/>
              <figcaption className="py-2 text-center text-sm font-bold text-blue-800">{label} ↗</figcaption></a></figure>
          ))}
        </div>
      </section>
      <Champions />
      <section id="reading" aria-labelledby="course-title" className="scroll-mt-16 border-t border-slate-100 bg-slate-50">
        <div className="mx-auto max-w-5xl px-5 py-10 md:py-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 id="course-title" className="text-2xl font-bold tracking-tight">우리 아이에게 맞는 과정</h2>
            <a className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-blue-800 hover:underline" href="/timetable"><CalendarDays size={17} aria-hidden="true"/>시간표 보기</a>
          </div>
          <div className="grid items-start gap-3 md:grid-cols-3 md:gap-5">
            {paths.map(({title,goal,color,links},i)=>(
              <article key={title} className={'overflow-hidden rounded-2xl border '+color}>
                <a href={'/curriculum#course-'+i} className="group block px-5 pt-5 pb-3 hover:bg-white/50">
                  <h3 className="flex items-center justify-between text-lg font-bold">{title}<span className="inline-flex items-center gap-1 text-sm group-hover:underline">레벨 보기 <ArrowRight size={15} aria-hidden="true"/></span></h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate-700 md:min-h-[72px]">{goal}</p>
                </a>
                <div className="mx-5 border-t border-current/15">
                  <a className="flex min-h-12 items-center gap-1 text-sm font-semibold hover:underline" href={'https://blog.naver.com/ourdebut/'+links[0][1]} target="_blank" rel="noopener">
                    {links[0][0]} <ArrowUpRight size={15} aria-hidden="true"/><span className="sr-only">네이버 블로그 새 창</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <details className="mt-4 text-sm text-slate-700">
            <summary className="group inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold">데뷰 블로그 더 보기<ChevronDown size={16} className="group-open:rotate-180" aria-hidden="true"/></summary>
            <div className="flex flex-wrap gap-x-6 text-blue-800">
              {paths[0].links.slice(1).map(([label,id])=><a className="py-3 hover:underline" key={id} href={'https://blog.naver.com/ourdebut/'+id} target="_blank" rel="noopener">{label} ↗</a>)}
              <a className="py-3 hover:underline" href="https://blog.naver.com/ourdebut" target="_blank" rel="noopener">전체 글 보기 ↗</a>
            </div>
          </details>
          <a className="debut-link" href="/timetable#high">고등 과정 시간표 보기 →</a>
        </div>
      </section>
      <section className="debut-wrap parent-story" aria-labelledby="voices">
        <h2 id="voices" className="debut-label">학부모 후기</h2>
        <blockquote>“숙제도 남아서 하고오니 잔소리 안 해도 되고 좋아요 ㅎㅎ”</blockquote>
        <p className="text-sm text-slate-600"><a href="https://m.place.naver.com/place/1531784280/review/visitor?reviewSort=recent" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">네이버 영수증 인증 후기 중에서 · 2026. 7. 31. 방문 ↗</a></p>
        <div className="flex flex-wrap gap-x-6"><a className="debut-link" href="/reviews">학부모 후기 더 보기 →</a><a className="debut-link" href="/debutian">학생 성장 이야기 →</a></div>
        <PressLink />
      </section>
      <section className="try-learning" aria-labelledby="try-title">
        <div className="debut-wrap">
          <p className="debut-label">데뷰 온라인 학습관</p>
          <h2 id="try-title">우리 아이가 공부할 방법을 직접 체험해 보세요.</h2>
          <p className="mt-3 text-slate-600">학부모님은 입장 코드 없이 체험할 수 있습니다.</p>
          <div className="trial-options">
            {[['voca','보카365','어원으로 단어 익히기'],['knowledge','수능배경지식365','개념 읽기'],['ort','ORT365','그림책 읽기']].map(([id,name,desc])=>
              <a key={id} href={'/study-room#'+id}><strong>{name} ↗</strong><span>{desc}</span></a>)}
          </div>
          <a className="debut-link" href="/study-room">재원생 학습관 입장 →</a>
        </div>
      </section>
      <section className="debut-wrap closing" aria-labelledby="visit-title">
        <div><p className="debut-label">최고의 나를 완성하자</p>
          <h2 id="visit-title">우리 아이에게 맞는 반을 찾아보세요.</h2>
          <a className="debut-link" href="https://pf.kakao.com/_pGxkPn/chat" target="_blank" rel="noopener noreferrer">카카오톡으로 상담하기 ↗</a>
        </div>
        <div className="debut-actions"><a className="debut-secondary" href="/timetable">시간표 보기</a><a className="debut-primary" href={booking} target="_blank" rel="noopener noreferrer">레벨테스트 예약 ↗</a></div>
      </section>
    </div>
  );
}

const archive = 'https://blog.naver.com/PostList.naver?blogId=ourdebut&categoryNo=25&parentCategoryNo=25&from=menu';
const topics = [
  ['스공셀테', '답을 가리고 혼자서도 설명할 수 있나요?'],
  ['스터디북', '헷갈리는 개념과 예외를 어떻게 정리했을까요?'],
  ['스피킹', '친구들 앞에서 자신의 생각을 영어로 가장 자신감 있게 발표한 학생들을 소개합니다.'],
  ['하브루타', '친구의 질문에 어떤 근거를 들어 답할까요?'],
  ['글잼', '내 생각을 뒷받침할 예시를 어떻게 골랐을까요?'],
  ['라이팅', '첫 문장부터 결론까지 주장이 이어지나요?'],
  ['데뷰', '이번 달에는 어떤 노력이 빛났을까요?'],
];
type Story = { id: string; topic: number; date: string };
const examples: Story[] = [
  { id:'224498615261', topic:6, date:'2026.11.30' },
  { id:'224494869624', topic:0, date:'2026.11.27' },
  { id:'224494863092', topic:1, date:'2026.11.27' },
  { id:'224494857980', topic:2, date:'2026.11.27' },
];

function parseChampions(xml:string) {
  const stories: Story[] = [];
  for (const item of xml.split(/<item\b[^>]*>/i).slice(1)) {
    const field = (key:string) => (item.match(new RegExp('<'+key+'[^>]*>([\\s\\S]*?)</'+key+'>','i'))?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g,'').trim();
    const id = field('link').match(/^https?:\/\/(?:m\.)?blog\.naver\.com\/ourdebut\/(\d+)(?:[?#]|$)/i)?.[1];
    const title = (field('title') + field('category')).replace(/\s|&nbsp;/g,'').replace(/카드셀테|셀프테스트/gi,'스공셀테').replace(/writing|에세이/gi,'라이팅');
    if (!id || !/챔피언|챔피온|champion/i.test(title)) continue;
    const time = Date.parse(field('pubDate'));
    const date = Number.isFinite(time) ? new Date(time+32400000).toISOString().slice(0,10).replace(/-/g,'.') : '';
    const topic = topics.findIndex(([name]) => title.includes(name));
    stories.push({id,topic:topic<0?6:topic,date});
  }
  return stories;
}

const latestChampions = unstable_cache(async () => {
  const res = await fetch('https://rss.blog.naver.com/ourdebut.xml', {cache:'no-store',signal:AbortSignal.timeout(4000)});
  const xml = await res.text();
  if (!res.ok || !/<item\b/i.test(xml)) throw new Error('Champion feed unavailable');
  return parseChampions(xml);
}, ['ourdebut-champions-v1'], {revalidate:1800});

async function Champions() {
  const live = await latestChampions().catch(()=>null);
  const all = [...(live || []), ...examples].filter((s,i,a)=>a.findIndex(x=>x.id===s.id)===i);
  const card = ({id,topic,date}:Story) => (
    <a key={id} href={'https://blog.naver.com/ourdebut/'+id} target="_blank" rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-blue-100 bg-white p-5 transition hover:border-blue-500 focus-visible:outline-blue-600">
      <span className="flex items-center justify-between text-xs font-semibold text-slate-500">{date || 'DEBUT'}<ArrowUpRight size={17} aria-hidden /></span>
      <strong className="mt-4 text-lg text-blue-800">{topics[topic][0]} 챔피언</strong>
      <span className="mt-2 grow break-keep text-sm leading-6 text-slate-700">{topics[topic][1]}</span>
      <span className="mt-5 text-sm font-bold text-blue-700 group-hover:underline">블로그 원문 보기</span>
    </a>
  );
  return <section id="champions" data-feed={live?'naver':'examples'} aria-labelledby="champions-title" className="scroll-mt-20 bg-blue-50 py-12">
    <div className="debut-wrap">
      <p className="debut-label">DEBUT CHAMPIONS</p>
      <h2 id="champions-title" className="mt-3 break-keep text-2xl font-extrabold tracking-tight sm:text-3xl">과정이 실력이 되는 순간</h2>
      <p className="mt-3 break-keep text-slate-600">데뷰 챔피언들이 직접 정리하고 말하고 복습한 기록을 만나 보세요.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{all.slice(0,4).map(card)}</div>
      {all.length>4 && <details className="mt-5"><summary className="cursor-pointer font-bold">이전 기록 더 보기 ({all.length-4})</summary>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{all.slice(4).map(card)}</div></details>}
      <a className="mt-6 inline-flex items-center gap-2 font-bold text-blue-800" href={archive} target="_blank" rel="noopener noreferrer">데뷰 챔피언 전체 보기 <ArrowUpRight size={16}/></a>
    </div>
  </section>;
}
