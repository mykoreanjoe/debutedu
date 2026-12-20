'use client';

import { philosophy } from './brand';
import Image from 'next/image';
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
            <h2 id="wheel-title" className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{philosophy}</h2>
            <p className="mt-4 leading-7 text-slate-600">한 문장을 배우고, 직접 설명하고, 혼자 말하기까지 세 단계를 체험해 보세요.</p>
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
          <h2 id="tools-title" className="text-center text-2xl font-bold md:text-3xl">선생님은 어떻게 함께하나요?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-slate-600">담임 선생님은 아이와 다음 목표를 정하고, 스터디 매니저 선생님은 수업 후 스피킹·라이팅 과제를 확인합니다.</p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-blue-800">스터디북 · 공부의 흐름을 봅니다</h3>
              <p className="my-4 leading-7">아이가 오늘의 목표와 배운 내용을 자기 말로 적습니다. 선생님은 어디에서 막혔고 다음에 무엇을 해 볼지 함께 짚습니다.</p>
              <p className="border-l-2 border-blue-300 pl-4 text-sm leading-6 text-slate-600">기록 예시<br/>오늘은 for와 since를 구별했다. 내일은 책을 덮고 내 이야기로 두 문장을 만들어 보자.</p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-indigo-700">스터디카드 · 다시 해낸 것을 봅니다</h3>
              <p className="my-4 leading-7">헷갈린 내용 하나를 질문으로 만듭니다. 답을 가리고 말해 봅니다. 맞히면 O, 헷갈리면 △, 틀리면 X를 표시하고 △와 X부터 다시 연습합니다.</p>
              <p className="border-l-2 border-indigo-300 pl-4 text-sm leading-6 text-slate-600">카드 예시<br/>앞면　3년 동안 / 2023년부터<br/>뒷면　for three years / since 2023</p>
            </article>
          </div>
          <details className="mt-5 rounded-xl border border-slate-200 bg-white px-5">
            <summary className="cursor-pointer py-4 font-semibold text-blue-800">스터디북 실물 예시와 복습 방법 보기</summary>
            <div className="grid gap-4 pb-4 sm:grid-cols-3">
              {[['mission_checklist_sample','학습 계획표'],['sample_nouns_notes','명사 학습 기록'],['sample_adj_adv_notes','형용사와 부사 정리']].map(([file,label])=>(
                <figure key={file}>
                  <Image src={'/images/studybook_'+file+'.jpg'} alt={label} width={520} height={390} className="h-48 w-full rounded-lg object-contain"/>
                  <figcaption className="mt-2 text-center text-sm">{label}</figcaption>
                </figure>
              ))}
            </div>
            <p className="pb-4 leading-7">수업에서 놓친 어휘와 문법을 스터디북에 정리합니다. 혼자 설명하기 어려운 내용은 카드에 옮기고, 데뷰 학습관에서 연습한 뒤 다시 확인합니다.</p>
            <a className="inline-block pb-5 font-semibold text-blue-800 hover:underline" href="https://blog.naver.com/ourdebut/224499359818" target="_blank" rel="noopener noreferrer">블로그에서 복습 사례 읽기 ↗</a>
          </details>
          <p className="mt-6 text-center font-semibold text-slate-700">어제 △였던 문장을 오늘 혼자 말할 수 있다면, 그게 성장입니다.</p>
        </div>
      </section>
    </div>
  );
}
