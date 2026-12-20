import React from 'react';
import { ArrowUpRight, Newspaper } from 'lucide-react';

export default function PressLink() {
  return (
    <a id="press" href="https://m.mkfn.co.kr/5043" target="_blank" rel="noopener noreferrer"
      className="group mt-8 flex scroll-mt-20 flex-col gap-3 border-t border-blue-100 pt-6 text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-700 md:flex-row md:items-center md:justify-between md:gap-6">
      <div>
        <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-800">
          <Newspaper size={16} aria-hidden="true"/>MKFN · 언론에 소개된 데뷰
        </p>
        <h3 className="mt-2 text-lg font-bold tracking-tight group-hover:text-blue-800 md:text-xl">왜 데뷰에서는 모든 학생이 수업 후에도 함께 공부할까요?</h3>
        <p className="mt-1 text-sm leading-6 text-slate-600">학생들은 학원에서 과제를 마치고 검사를 받은 뒤, 집에서 스스로 복습하는 습관을 기릅니다.</p>
      </div>
      <span className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-bold text-blue-800 group-hover:underline">
        기사 읽기 <ArrowUpRight size={17} aria-hidden="true"/><span className="sr-only">새 창</span>
      </span>
    </a>
  );
}
