import React from 'react';
import Link from 'next/link';
import { learningValue } from '@/components/brand';
import LearningWheel from '@/components/LearningWheel';
import { pageInfo } from '../siteInfo';

export const metadata = pageInfo('/why-debut');

export default function WhyDebutPage() {
  return (
    <div className="break-keep bg-white text-slate-900">
      <h1 className="sr-only">데뷰 학습법</h1>
      <LearningWheel />
      <section className="mx-auto max-w-5xl px-5 py-14 text-center" aria-labelledby="progress-heading">
        <p className="text-sm font-bold text-blue-800">{learningValue}</p>
        <h2 id="progress-heading" className="mt-2 text-2xl font-bold md:text-3xl">아이의 성장은 어떻게 확인하나요?</h2>
        <div className="my-7 grid gap-4 text-left md:grid-cols-3">
          {[
            ['매 수업', '스터디북과 스터디카드에서 혼자 설명할 수 있게 된 문장과 다시 연습할 문장을 구분합니다.'],
            ['매월', '담임 선생님이 월말고사와 스피킹, 스터디북 기록을 함께 살펴 다음 달 목표를 정합니다.'],
            ['6개월마다', '레벨에 맞는 성취도 평가로 지난 학기의 변화를 확인하고 다음 학습 단계를 계획합니다.'],
          ].map(([title,copy])=>(
            <article key={title} className="rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold text-blue-800">{title}</h3>
              <p className="mt-2 leading-7 text-slate-700">{copy}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 font-semibold text-blue-800">
          <Link className="py-3 hover:underline" href="/debutian">학생 성장 이야기 →</Link>
          <Link className="py-3 hover:underline" href="/reviews">학부모 후기 →</Link>
          <Link className="py-3 hover:underline" href="/curriculum">반별 수업 안내 →</Link>
        </div>
      </section>
    </div>
  );
}
