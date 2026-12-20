import React from 'react';
import Link from 'next/link';
import { philosophy, learningValue, courseColors } from '@/components/brand';

const example = [
  ['발견', '문장을 읽었는데 왜 for를 썼는지 모르겠어요.'],
  ['기록', '스터디북에 질문을 쓰고, 카드 앞면에 ‘3년 동안’이라고 적었어요.'],
  ['연습', '뒷면을 가리고 말했어요. 아직 헷갈려서 △를 표시했어요.'],
  ['설명', '기간 앞에는 for를 써요. 이제 for three years라고 말할 수 있어요.'],
  ['도전', '다음에는 내가 영어를 공부한 기간을 한 문장으로 써 볼래요.'],
];

export default function DebutianPage() {
  return (
    <div className="mx-auto max-w-5xl break-keep px-5 py-12 text-slate-900">
      <header className="text-center">
        <p className="text-sm font-bold text-blue-800">{philosophy}</p>
        <h1 className="mt-2 text-3xl font-extrabold">학생 성장 이야기</h1>
        <p className="mt-4 leading-7 text-slate-600">데뷰는 아이가 막힌 부분을 스스로 찾아내고, 다시 도전해 혼자 설명하는 순간을 소중히 여깁니다.</p>
      </header>
      <section className="mx-auto my-9 max-w-3xl rounded-2xl bg-blue-50 p-5 sm:p-8">
        <h2 className="text-xl font-bold text-blue-900">△에서 O까지, 문장 하나의 변화</h2>
        <p className="mt-1 text-sm text-blue-800">스터디카드 학습 예시</p>
        <ol className="mt-5 space-y-4">
          {example.map(([step,copy])=>(
            <li key={step} className="flex items-start gap-4 leading-7">
              <strong className="shrink-0 text-blue-800">{step}</strong><span>{copy}</span>
            </li>
          ))}
        </ol>
        <a className="mt-5 inline-block py-2 font-bold text-blue-800 hover:underline" href="https://blog.naver.com/ourdebut/224499359818" target="_blank" rel="noopener noreferrer">블로그에서 실제 복습 사례 읽기 ↗</a>
      </section>
      <h2 className="text-center text-2xl font-bold">{learningValue}</h2>
      <p className="my-4 text-center leading-7">스터디카드로 배운 내용을 확인하고, 데뷰 보상 카드로 노력과 성취를 기념합니다.</p>
      <div className="grid gap-3 md:grid-cols-3">
        {[
          ['미션 카드','매번 학습에 꾸준히 참여한 노력을 격려합니다.'],
          ['마스터 카드','아카데믹 챔피언의 성취를 기념합니다.'],
          ['챔피언 카드','목표를 달성한 챔피언의 노력과 결과를 축하합니다.'],
        ].map(([label,copy])=><article key={label} className={'rounded-2xl border p-5 '+courseColors.achievement}><h3 className="font-bold">{label}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{copy}</p></article>)}
      </div>
      <details className="mt-7 rounded-2xl border border-slate-200 p-5">
        <summary className="cursor-pointer font-bold">챔피언 평가 항목과 데뷰인 선정 기준 보기</summary>
        <p className="mt-4 leading-7">초등 챔피언은 스터디북, 스피킹, 어휘, 하브루타 문법을 살펴봅니다. 중등 챔피언은 스터디북, 내신 100점, 어휘, 하브루타 문법이 평가 항목입니다.</p>
                <section className="mt-5">
                    <h2 className="text-2xl md:text-3xl font-bold text-center mb-5 text-gray-800">데뷰인 선정 기준</h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                            <h3 className="text-xl font-semibold text-blue-700 mb-4 text-center">초등 데뷰인 (6개월)</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700">
                                <li>3관왕 (학원 표기 ‘스스보하+아’), 성취도 평가 레벨 내 상위 3% 달성</li>
                                <li>참고 자료: 3~8월, 9월~2월</li>
                            </ul>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                            <h3 className="text-xl font-semibold text-emerald-700 mb-4 text-center">중등 데뷰인 (6개월)</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-700">
                                <li>3관왕 (스피킹, 아카데믹, 스터디북)</li>
                                <li>내신 100점, 고1/2/3 각 90점대 이상 성취도 평가 결과</li>
                            </ul>
                        </div>
                    </div>
                </section>
      </details>
      <div className="mt-7 flex flex-wrap justify-center gap-x-6 font-semibold text-blue-800">
        <Link href="/reviews" className="py-3 hover:underline">학부모 후기 →</Link>
        <a href="https://blog.naver.com/ourdebut" target="_blank" rel="noopener noreferrer" className="py-3 hover:underline">블로그에서 성장 이야기 더 보기 ↗</a>
      </div>
    </div>
  );
}
