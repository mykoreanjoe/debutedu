import { courseColors } from './brand';
import React from 'react';
import { chartCourses } from '../app/curriculum/elementary-level-chart';

const courses = [
  {
    title: '초등', accent: courseColors.elementary,
    goal: '소리와 글자를 연결하고, 읽은 이야기를 자기 말로 표현해요.',
    rows: Array.from({length:9},(_,i)=>chartCourses.filter(c=>c.gridRowStart===9-i)),
    practice: '읽은 이야기에서 기억에 남는 문장을 골라 말해 봅니다.',
  },
  {
    title: '초등 인텐시브', accent: courseColors.intensive,
    goal: '영어를 앞에서부터 읽고, 문법을 문장에 적용해요.',
    rows: [
      ['Prep','Prep+','읽고 쓰기'], ['Start','Start+','중등 기초'],
      ['DI1','DI1+','문장 구조'], ['DI2','DI2+','긴 지문 독해'],
      ['DI3','DI3+','중등 심화'], ['DH1','DH1+','고1 수준'],
      ['DH2','DH2+','고2 수준'], ['DH3','','고3 수준'],
    ],
    practice: '지문을 끊어 읽고 핵심 문장을 말합니다. 틀린 문법 문제는 이유를 설명하고 카드로 재확인합니다.',
  },
  {
    title: '중등', accent: courseColors.middle,
    goal: '문장의 구조를 분석하고 내신과 모의고사에서 정답의 근거를 찾아요.',
    rows: [
      ['Start','Start+','기본 문법'], ['Inter','Inter+','구문과 독해'],
      ['Master','Master+','고등 진입'],
    ],
    practice: '구문을 분석해 말하고 오답 근거를 설명합니다. 학교별 내신과 수행평가를 준비하며 취약 구문을 다시 테스트합니다.',
  },
];

export default function LevelOverview({onSelect}: {onSelect: (index: number) => void}) {
  return (
    <section id="levels" aria-labelledby="levels-title" className="scroll-mt-20 bg-white px-4 py-12 text-slate-800">
      <div className="mx-auto max-w-6xl break-keep">
        <h2 id="levels-title" className="text-center text-2xl font-bold md:text-3xl">과정별 레벨 한눈에 보기</h2>
        <p className="mt-3 text-center leading-7 text-slate-600">과정별로 레벨과 학습 목표를 비교하세요. 반 배정은 현재 실력과 학습 습관을 함께 살펴 결정합니다.</p>
        <nav aria-label="과정 바로가기" className="mt-5 flex flex-wrap justify-center gap-2 lg:hidden">
          {courses.map((c,i)=><a key={c.title} href={'#course-'+i} className={'rounded-full border px-3 py-3 text-sm font-semibold '+c.accent}>{c.title}</a>)}
        </nav>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {courses.map((c,i)=>(
            <article id={'course-'+i} key={c.title} className="scroll-mt-20 overflow-hidden rounded-2xl border border-slate-200">
              <div className={'border-b p-5 '+c.accent}>
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-700">{c.goal}</p>
              </div>
              <table className="w-full table-fixed text-center text-sm">
                <caption className="sr-only">{c.title} 레벨 비교</caption>
                <thead className="bg-slate-50 text-xs text-slate-600"><tr><th className="py-3">단계</th><th>다음 단계</th><th>{i===0?'각 기간':'학습 초점'}</th></tr></thead>
                <tbody>
                  {c.rows.map((row,index)=>(
                    <tr key={index} className="border-t border-slate-100">
                      {[0,1].map(j=>{
                        const item=row[j];
                        return <td key={j} className="py-2 font-semibold">
                          {typeof item==='string' ? item||'—' : <span className="inline-block border-b-4 pb-0.5" style={{borderColor:item.color}}>{item.id}</span>}
                        </td>;
                      })}
                      <td className="py-2 text-xs text-slate-600">{typeof row[0]==='string'?String(row[2]):row[0].length.replace('m','개월')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="m-4 rounded-xl bg-slate-50 p-4 text-sm leading-6">
                <strong>학습 확인 방법</strong>
                <p className="mt-1">{c.practice}</p>
              </div>
              <div className="flex flex-wrap gap-x-4 px-5 pb-3">
                <button type="button" onClick={()=>onSelect(i)} className="min-h-11 font-bold text-blue-800 hover:underline">{c.title} 수업 보기 ↓</button>
                {i===2 && <button type="button" onClick={()=>onSelect(3)} className="min-h-11 font-bold text-indigo-700 hover:underline">중등 내신 보기 ↓</button>}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a className="rounded-lg bg-blue-800 px-5 py-3 font-bold text-white" href="/timetable">수업 시간표 보기</a><a className="rounded-lg border border-indigo-200 px-5 py-3 font-bold text-indigo-800" href="/timetable#high">고등 과정 시간표</a>
        </div>
      </div>
    </section>
  );
}
