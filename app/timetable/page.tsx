import React from 'react';
import Link from 'next/link';
import { courseColors } from '@/components/brand';
import { completionStudy } from '@/components/completionStudy';
import { pageInfo } from '../siteInfo';

export const metadata = pageInfo('/timetable');

const groups = [
  {id:'elementary', title:'초등', color:courseColors.elementary, rows:[
    ['DK ~ D4','월수금','14:30–16:05'], ['D3 ~ D6','월수금','16:10–17:45'], ['D3 ~ D7','화목','15:00–17:25'],
  ]},
  {id:'intensive', title:'초등 인텐시브', color:courseColors.intensive, rows:[
    ['DI Prep+','월수금','16:10–17:45'], ['인텐시브','월수금','18:00–19:35'], ['인텐시브','화목','18:00–20:25'],
  ]},
  {id:'middle', title:'중등', color:courseColors.middle, rows:[
    ['Start','화목','17:00 시작'], ['Inter+','월수금','16:10–17:45'], ['Master+','월수금','18:00–19:35'],
    ['Master','월금','17:00–20:00'], ['Master','화목','17:00–20:00'],
  ]},
  {id:'high', title:'고등', color:courseColors.high, rows:[
    ['Inter','월금','19:00–22:00'], ['Inter','화목','19:00 시작'], ['Master','화목','19:00–22:00'],
  ]},
];

export default function TimetablePage() {
  return (
    <div className="mx-auto max-w-5xl break-keep px-4 py-10 text-slate-900">
      <h1 className="text-center text-3xl font-extrabold">반별 수업 시간표</h1>
      <p className="mt-4 text-center leading-7">표는 정규 수업 기준입니다. 하원 전 <a className="font-bold text-blue-800 underline" href="#completion">완성학습 30분~1시간</a>을 고려해 주세요.</p>
      <nav aria-label="과정별 시간표" className="my-6 flex flex-wrap justify-center gap-2">
        {groups.map(g=><a key={g.id} href={'#'+g.id} className={'rounded-full border px-3 py-3 text-sm font-bold '+g.color}>{g.title}</a>)}
      </nav>
      <div className="grid items-start gap-5 md:grid-cols-2">
        {groups.map(g=>(
          <section key={g.id} id={g.id} className="scroll-mt-20 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <h2 className={'border-b px-4 py-3 text-xl font-bold '+g.color}>{g.title}</h2>
            <table className="w-full text-center text-sm tabular-nums sm:text-base">
              <caption className="sr-only">{g.title} 정규 수업 시간</caption>
              <thead className="bg-slate-50 text-xs text-slate-600"><tr><th className="py-3">반</th><th>요일</th><th>시간</th></tr></thead>
              <tbody>{g.rows.map(([level,days,time])=>(
                <tr className="border-t border-slate-100" key={level+days}>
                  <th scope="row" className="py-3 font-semibold">{level}</th><td>{days}</td><td>{time}</td>
                </tr>
              ))}</tbody>
            </table>
          </section>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">시작 시각만 표시된 반의 종료 시각과 고등부의 정확한 하원 시각은 <a className="font-semibold text-blue-800 underline" href="https://pf.kakao.com/_pGxkPn/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담</a>에서 확인해 주세요.</p>
      <section id="completion" className="my-6 scroll-mt-20 rounded-2xl bg-blue-50 p-5 md:p-7">
        <h2 className="text-xl font-bold text-blue-800">완성학습과 하원</h2>
        <p className="mt-3 leading-7">{completionStudy}</p>
        <p className="mt-3 text-sm text-blue-900">예를 들어 초등반 수업이 17:45에 끝나면 18:15~18:45에 하원합니다.</p>
      </section>
      <details className="rounded-2xl border p-5">
        <summary className="cursor-pointer font-bold">수요 클리닉 · 초등 및 중등</summary>
        <p className="mt-3 leading-7">수요일 17:00~22:00 사이에 학생별로 진행합니다. 중등부에서 실력 보충이 필요한 학생은 의무적으로 참여합니다.</p>
      </details>
      <div className="mt-6 text-center"><Link className="inline-block py-3 font-bold text-blue-800" href="/curriculum#levels">과정별 레벨 비교하기 →</Link></div>
    </div>
  );
}
