'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AccountLink } from './AcademyAuth';
import Image from 'next/image';
import { booking } from './brand';
import Link from 'next/link';
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react';

const courses = [
  ['데뷰 학습법','/why-debut#wheel'], ['커리큘럼','/curriculum#levels'],
  ['시간표','/timetable'], ['학부모 후기','/reviews'],
];
const row = 'flex min-h-12 items-center justify-between gap-1 rounded-lg px-3 text-base font-semibold hover:bg-blue-50 focus-visible:bg-blue-50 lg:text-sm';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (e.target instanceof Node && !nav.current?.contains(e.target)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    const resize = () => setOpen(false);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <nav ref={nav} className="relative max-w-[1200px] mx-auto flex h-14 md:h-16 items-center justify-between px-3 sm:px-6" aria-label="주 메뉴">
        <Link href="/" onClick={close} className="flex min-h-11 items-center gap-1.5 text-base font-extrabold tracking-tight text-[#102A43] sm:text-xl"><Image src="/debutlogo.png" alt="" width={40} height={40} priority className="size-9 sm:size-10 object-contain"/>데뷰영어학원</Link>
        <div className="flex items-center gap-1 lg:gap-3">
          <Link href="/timetable" onClick={close} className="lg:hidden rounded-lg px-3 py-3 text-sm font-bold text-blue-800 hover:bg-blue-50">시간표</Link>
          <button type="button" ref={toggle} aria-expanded={open} aria-controls="all-menu" aria-label={open?'메뉴 닫기':'메뉴 열기'}
            onClick={()=>setOpen(v=>!v)} className="flex min-h-11 min-w-11 items-center justify-center text-slate-700 lg:hidden">
            {open?<X size={22}/>:<Menu size={22}/>}
          </button>
          <div id="all-menu" className={(open?'block':'hidden')+' absolute right-0 top-full max-h-[calc(100dvh-4rem)] w-full overflow-y-auto rounded-b-2xl border-t border-slate-100 bg-white p-3 text-slate-800 shadow-lg sm:w-80 lg:static lg:flex lg:w-auto lg:items-center lg:gap-0 xl:gap-2 lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none'}>
            {courses.map(([name,href])=>(
              <Link key={href} href={href} onClick={close} className={row+(href==='/timetable'?' hidden! lg:flex!':'')}>
                {name}<ChevronRight size={17} className="text-slate-400 lg:hidden" aria-hidden="true"/>
              </Link>
            ))}
            <a href="https://learn.debutedu.com/books" onClick={close} className={row}>
              데뷰북스<ChevronRight size={17} className="text-slate-400 lg:hidden" aria-hidden="true"/>
            </a>
            <Link href="/study-room" onClick={close} className={row}>온라인 학습관<ChevronRight size={15} className="lg:hidden" aria-hidden="true"/></Link>
            <AccountLink close={close} className={row}/>
            <a href={booking} target="_blank" rel="noopener noreferrer" onClick={close} className={row+' bg-[#102A43] text-white hover:bg-blue-800! focus-visible:bg-blue-800!'}>
              레벨테스트 예약 <ArrowUpRight size={16} aria-hidden="true"/>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
