'use client';

import PressLink from './PressLink';
import { completionStudy } from '@/components/completionStudy';
import React, { useState } from 'react';

const stages = [
  ['수업', '왜 그런지 알겠어요.', '선생님과 문장을 의미 단위로 끊어 읽고, 어디서 뜻이 막히는지 찾습니다.', 'She has lived here / for three years.', '3년 전부터 지금까지 이어지는 일이라는 걸 이해해요.'],
  ['완성학습', '제 말로 설명할 수 있어요.', completionStudy, 'for three years 또는 since 2023?', '기간에는 for, 시작 시점에는 since를 쓴다고 설명하고, 각각 예문을 한 문장씩 써요.'],
  ['스공셀테', '혼자서도 해냈어요.', '스스로 공부하고 스스로 테스트합니다. 답을 가리고 말한 뒤 헷갈린 카드만 다시 꺼냅니다.', '그녀는 이곳에 3년째 살고 있어요.', '카드 없이도 문장이 떠오르면 O. 아직 막히면 다음 수업에서 다시 물어봐요.'],
];

export default function LearningWheel() {
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState(false);
  const stage = stages[active];
  function select(index: number) {
    setActive(index);
    setAnswer(false);
  }
  return (
    <div className="break-keep">
      <section id="wheel" className="scroll-mt-20 bg-white px-5 py-14 md:py-20" aria-labelledby="wheel-title">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-widest text-blue-800">DEBUT LEARNING WHEEL</p>
            <h2 id="wheel-title" className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">배운 것을, 내 실력으로.</h2>
            <p className="mt-4 leading-7 text-slate-600">수업에서 이해하고, 완성학습에서 설명하고, 스공셀테로 혼자 해냅니다.</p>
          </div>
          <div className="mt-8 grid items-center gap-6 md:grid-cols-2">
            <div role="group" aria-label="학습 단계 선택" className="relative mx-auto aspect-square w-full max-w-[340px]">
              <svg viewBox="0 0 300 300" className="absolute inset-0 w-full" aria-hidden="true">
                {[0,1,2].map(i => <g key={i} transform={'rotate(' + i*120 + ' 150 150)'} fill={active === i ? '#1e40af' : '#a5b4fc'}>
                  <path d="M150 38 A112 112 0 0 1 258 178" fill="none" stroke={active === i ? '#1e40af' : '#c7d2fe'} strokeWidth="9" strokeLinecap="round"/>
                  <path d="M246 170 L269 176 L252 191 Z"/>
                </g>)}
              </svg>
              <p className="absolute inset-0 flex items-center justify-center text-center text-lg font-bold leading-6 text-blue-900">스스로<br/>해내는 힘</p>
              {stages.map(([name],i) => (
                <button key={name} type="button" aria-pressed={active===i} onClick={()=>select(i)}
                  style={{left:['50%','81%','19%'][i],top:['13%','69%','69%'][i]}}
                  className={'absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-3 text-sm font-bold whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-indigo-600 sm:px-5 sm:text-base ' + (active===i?'border-blue-800 bg-blue-800 text-white':'border-indigo-200 bg-white text-blue-900')}>
                  {i+1} {name}
                </button>
              ))}
            </div>
            <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5 sm:p-7">
              <div aria-live="polite">
                <p className="text-sm font-bold text-blue-800">0{active+1} / {stage[0]}</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">{stage[1]}</h3>
                <p className="mt-3 leading-7 text-slate-700">{stage[2]}</p>
                <div className="my-4 rounded-xl bg-white p-4">
                  <p className="text-xs font-bold text-indigo-700">중등 문장 학습 예시</p>
                  <p className="mt-2 font-semibold text-slate-900">{stage[3]}</p>
                  {active===2 && answer && <p className="mt-2 font-bold text-blue-800">She has lived here for three years.</p>}
                  {active===2 && <button type="button" aria-expanded={answer} onClick={()=>setAnswer(!answer)} className="py-3 text-sm font-bold text-blue-800 underline">{answer?'답 가리기':'영어로 말한 뒤 정답 확인'}</button>}
                  <p className="mt-2 text-sm leading-6 text-slate-600">{stage[4]}</p>
                </div>
              </div>
              <button type="button" onClick={()=>select((active+1)%3)} className="min-h-11 font-bold text-blue-800">{active===2?'다음 수업으로':stages[active+1][0]+' 보기'} →</button>
            </div>
          </div>
          <PressLink />
        </div>
      </section>
      <section className="bg-slate-50 px-5 py-14 text-slate-800" aria-labelledby="tools-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="tools-title" className="text-center text-2xl font-bold md:text-3xl">데뷰는 공부한 흔적을 어떻게 볼까요?</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-blue-800">스터디북 · 공부의 흐름을 봅니다</h3>
              <p className="my-4 leading-7">아이가 오늘 목표와 배운 내용을 자기 말로 적습니다. 선생님은 어디에서 막혔고 다음에 무엇을 해 볼지 함께 짚습니다.</p>
              <p className="border-l-2 border-blue-300 pl-4 text-sm leading-6 text-slate-600">기록 예시<br/>오늘은 for와 since를 구별했다. 내일은 책을 덮고 내 이야기로 두 문장을 만들어 보자.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-indigo-700">스터디카드 · 다시 해낸 것을 봅니다</h3>
              <p className="my-4 leading-7">헷갈린 내용 하나를 질문으로 만듭니다. 답을 가리고 직접 말한 뒤, △와 X를 모아 다시 도전합니다.</p>
              <p className="border-l-2 border-indigo-300 pl-4 text-sm leading-6 text-slate-600">카드 예시<br/>앞면　3년 동안 / 2023년부터<br/>뒷면　for three years / since 2023</p>
            </article>
          </div>
          <p className="mt-6 text-center font-semibold text-slate-700">어제 △였던 문장을 오늘 혼자 말할 수 있다면, 그게 성장입니다.</p>
        </div>
      </section>
    </div>
  );
}
