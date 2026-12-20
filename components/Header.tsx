'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const primary = [
  ['데뷰 학습법','/why-debut'], ['커리큘럼','/curriculum'], ['시간표','/timetable'],
  ['성장 이야기','/debutian'], ['학원 소식','/news'], ['학습관','/study-room'],
];
const more = [
  ['데뷰 스토리','/story'], ['칼럼과 수업 사례','/#reading'], ['데뷰후기','/reviews'],
  ['데뷰데이','/debut-day'], ['파트너스','/partners'], ['같이완성 커뮤니티','/community'],
];

export default function Header() {
  const [open,setOpen] = useState(false);
  const toggle = React.useRef<HTMLButtonElement>(null);
  return (
    <header className="sticky top-0 z-40 bg-white shadow-md"
      onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);}}
      onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus();}}}>
      <nav className="container relative mx-auto flex h-16 items-center justify-between px-3 sm:px-6" aria-label="주 메뉴">
        <Link href="/" onClick={()=>setOpen(false)} className="text-lg font-bold text-blue-800 sm:text-xl">목동데뷰영어</Link>
        <div className="flex items-center gap-1">
          {primary.map(([name,href])=>(
            <Link key={href} href={href} onClick={()=>setOpen(false)}
              className={'rounded px-3 py-3 text-sm hover:text-blue-700 hover:underline '+(name==='시간표'?'font-bold text-blue-800':'hidden text-gray-600 lg:block')}>{name}</Link>
          ))}
          <button type="button" ref={toggle} aria-expanded={open} aria-controls="all-menu" aria-label={open?'메뉴 닫기':'전체 메뉴 열기'}
            onClick={()=>setOpen(!open)} className="flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 text-sm text-slate-700">
            <span className="hidden lg:inline">전체 메뉴</span>{open?<X size={21}/>:<Menu size={21}/>}
          </button>
        </div>
        <div id="all-menu" hidden={!open} className="absolute right-0 top-full max-h-[75dvh] w-full overflow-y-auto rounded-b-xl border bg-white p-3 shadow-lg sm:w-96">
          <div className="grid grid-cols-2">
            {[...primary,...more].map(([name,href])=>(
              <Link key={href} href={href} onClick={()=>setOpen(false)} className="rounded-lg px-2 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-800">{name}</Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
