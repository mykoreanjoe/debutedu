'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, MessageCircle } from 'lucide-react';

const arrow = 'grid size-11 place-items-center rounded-full bg-white text-blue-900 shadow-md ring-1 ring-blue-900/10 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:opacity-55';

export default function FloatingInquiryButton() {
  const [edge, setEdge] = useState({ top: true, bottom: false });
  useEffect(() => {
    function check() {
      const top = window.scrollY <= 1;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setEdge(prev => prev.top === top && prev.bottom === bottom ? prev : { top, bottom });
    }
    const observer = new ResizeObserver(check);
    observer.observe(document.body);
    window.addEventListener('scroll', check, {passive:true});
    window.addEventListener('resize', check);
    check();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  function jump(bottom: boolean) {
    window.scrollTo({
      top: bottom ? document.documentElement.scrollHeight : 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <aside aria-label="빠른 이동과 상담" className="fixed z-30 flex items-center gap-2 md:flex-col"
      style={{right:'max(12px, env(safe-area-inset-right))',bottom:'calc(14px + env(safe-area-inset-bottom))'}}>
      <button type="button" className={arrow+(edge.top?' hidden!':'')} aria-label="맨 위로" title="맨 위로" disabled={edge.top} onClick={()=>jump(false)}>
        <ArrowUp size={20} aria-hidden="true"/>
      </button>
      <button type="button" className={arrow+' hidden! md:grid!'} aria-label="맨 아래로" title="맨 아래로" disabled={edge.bottom} onClick={()=>jump(true)}>
        <ArrowDown size={20} aria-hidden="true"/>
      </button>
      <a href="https://pf.kakao.com/_pGxkPn/chat" aria-label="카카오톡 상담 새 창" title="카카오톡 상담" target="_blank" rel="noopener noreferrer"
        className="grid size-12 place-items-center rounded-full bg-[#FEE500] text-[#391B1B] shadow-md hover:bg-[#ffdf00] focus-visible:outline-2 focus-visible:outline-blue-700">
        <MessageCircle size={24} fill="currentColor" aria-hidden="true"/>
      </a>
    </aside>
  );
}
