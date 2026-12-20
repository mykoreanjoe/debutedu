import PressLink from './PressLink';
import { completionStudy } from '@/components/completionStudy';
import React from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown } from 'lucide-react';

const steps = [
  ['수업', '배운 내용을 자기 말로 정리하고, 막힌 부분을 스터디북에 표시해요.'],
  ['완성학습', completionStudy],
  ['스공셀테', '답을 가리고 스스로 테스트해요. 다시 막힌 질문은 다음 수업에서 함께 풀어요.'],
];

const paths = [
  { title:'초등', goal:'처음 보는 단어를 읽고, 이야기 한 장면을 영어로 말해요.', color:'bg-blue-50 text-blue-700 border-blue-200', links:[['음절로 단어 읽기','223717075673'],['첫 수업 적응 사례','223681232584'],['파닉스반 소개','223924053006']] },
  { title:'초등 인텐시브', goal:'긴 문장을 끊어 읽고, 배운 문법을 직접 설명해요.', color:'bg-purple-50 text-purple-700 border-purple-200', links:[['스터디카드 복습 사례','224499359818']] },
  { title:'중등', goal:'목일중·목동중 내신과 모의고사에서 정답의 근거를 찾아요.', color:'bg-emerald-50 text-emerald-700 border-emerald-200', links:[['목일중 기말고사 자료','224472966000']] },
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
              한 문장으로 수업 체험하기 <ArrowRight size={16} aria-hidden="true"/>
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
        <PressLink />
      </section>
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
        </div>
      </section>
    </div>
  );
}
