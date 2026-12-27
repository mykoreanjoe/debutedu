'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { publicPaths } from '@/app/siteInfo';

type Choice = 'allow' | 'deny' | 'unset';
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  wcs_add?: Record<string, string>;
  wcs?: unknown;
  wcs_do?: () => void;
  'ga-disable-G-WNBBJY06SL'?: boolean;
  debutAnalyticsPath?: string;
};

const GA = 'G-WNBBJY06SL';
const NAVER = '5ba3f99055bd6';
const KEY = 'debut-visitor-statistics-v1';
const denied = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
} as const;

function productionHost() {
  return window.location.hostname === 'www.debutedu.com' ||
    window.location.hostname === 'debutedu.com';
}

// Never send query strings or student/member page paths to the analytics tags.
function permittedPath() {
  if (!publicPaths.includes(window.location.pathname) || window.location.search) return false;
  if (!document.referrer) return true;
  try {
    const ref = new URL(document.referrer);
    // Do not attribute a return from a student page, or a URL containing arbitrary parameters.
    return !ref.search && !ref.hash &&
      (ref.origin !== window.location.origin || publicPaths.includes(ref.pathname));
  } catch { return false; }
}

function appendScript(id: string, src: string, onLoad?: () => void) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  if (onLoad) script.addEventListener('load', onLoad, { once: true });
  document.head.appendChild(script);
}

export default function VisitorAnalytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice>('unset');
  const [ready, setReady] = useState(false);
  const isPublic = publicPaths.includes(pathname || '');

  const counted = useRef('');
  useEffect(() => {
    if (!productionHost() || !isPublic || !pathname || pathname !== location.pathname) {
      counted.current = '';
      return;
    }
    if (counted.current === pathname || navigator.webdriver) return;
    counted.current = pathname;
    try { if (localStorage.getItem(KEY) === 'deny') return; } catch { return; }
    let source = 'direct';
    if (document.referrer) {
      try {
        const host = new URL(document.referrer).hostname;
        source = ['naver.com','google.com','google.co.kr','debutedu.com','kakao.com','daum.net']
          .find(d => host === d || host.endsWith('.' + d)) || 'other';
      } catch { source = 'other'; }
    }
    void fetch('https://learn.debutedu.com/api/views', {
      method:'POST', credentials:'omit', referrerPolicy:'origin', keepalive:true,
      body: pathname + '|' + source
    }).catch(() => {});
  }, [pathname, isPublic]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'allow' || saved === 'deny') setChoice(saved);
    } catch { /* Storage may be blocked. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const w = window as AnalyticsWindow;
    if (choice !== 'allow' || !productionHost() || !permittedPath()) {
      w['ga-disable-G-WNBBJY06SL'] = true;
      if (w.debutAnalyticsPath) {
        w.gtag?.('consent', 'update', denied);
        // Unload third-party scripts before displaying member/learning screens.
        window.location.reload();
      }
      return;
    }
    if (w.debutAnalyticsPath && w.debutAnalyticsPath !== window.location.pathname) {
      w['ga-disable-G-WNBBJY06SL'] = true;
      window.location.reload();
      return;
    }
    if (w.debutAnalyticsPath) return;
    w.debutAnalyticsPath = window.location.pathname;
    w['ga-disable-G-WNBBJY06SL'] = false;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag('consent', 'default', denied);
    w.gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
    w.gtag('set', 'allow_google_signals', false);
    w.gtag('set', 'allow_ad_personalization_signals', false);
    w.gtag('js', new Date());
    w.gtag('config', GA, {
      page_location: window.location.origin + window.location.pathname,
      page_referrer: document.referrer || '',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: window.location.hostname,
      cookie_expires: 7776000,
    });
    appendScript('debut-ga4', 'https://www.googletagmanager.com/gtag/js?id=' + GA);

    w.wcs_add = { wa: NAVER };
    appendScript('debut-naver-analytics', 'https://wcs.naver.net/wcslog.js', () => {
      if (productionHost() && permittedPath() && w.debutAnalyticsPath === window.location.pathname &&
          !w['ga-disable-G-WNBBJY06SL'] && w.wcs) w.wcs_do?.();
    });
  }, [choice, ready, pathname]);

  useEffect(() => {
    if (!ready || choice !== 'allow' || !productionHost() || !permittedPath()) return;
    // Give each measured public page its own document. This avoids duplicate
    // SPA history events, and isolates scripts from student/member routes.
    function onLink(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') as HTMLAnchorElement | null : null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      let url: URL;
      try { url = new URL(a.href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin ||
          (url.pathname === window.location.pathname && url.search === window.location.search)) return;
      e.preventDefault();
      window.location.assign(url.href);
    }
    document.addEventListener('click', onLink, true);
    return () => document.removeEventListener('click', onLink, true);
  }, [choice, ready, pathname]);

  function choose(value: 'allow' | 'deny') {
    const w = window as AnalyticsWindow;
    if (value === 'deny') {
      w['ga-disable-G-WNBBJY06SL'] = true;
      w.gtag?.('consent', 'update', denied);
    }
    try { localStorage.setItem(KEY, value); } catch { /* Session choice still applies. */ }

    setChoice(value);
  }

  if (!ready || !isPublic) return null;
  return (
    <details style={{textAlign:'center',fontSize:13,lineHeight:1.7,padding:'10px 14px',background:'#102A43',color:'#fff'}}>
      <summary style={{cursor:'pointer'}}>방문 통계 및 쿠키 설정</summary>
      <p style={{maxWidth:560,margin:'10px auto'}}>공개 페이지 조회수와 유입처 분류는 개인 식별자 없이 자체 집계합니다. 아래 항목을 선택하면 Google Analytics와 네이버 애널리틱스에 공개 페이지 방문 정보, 유입 경로, 기기 정보 및 쿠키 식별자를 전송합니다. 광고 목적으로 사용하지 않습니다. 만 14세 미만은 보호자와 함께 선택해 주세요.</p>
      <label style={{cursor:'pointer',display:'inline-flex',alignItems:'center',gap:8,minHeight:44}}>
        <input type="checkbox" checked={choice === 'allow'} onChange={e=>choose(e.currentTarget.checked?'allow':'deny')} />
        방문 통계 참여 (선택)
      </label>
      <p><a href="https://policies.google.com/privacy?hl=ko" target="_blank" rel="noopener noreferrer">Google 개인정보 안내</a> · <a href="https://policy.naver.com/policy/privacy.html" target="_blank" rel="noopener noreferrer">네이버 개인정보 안내</a></p>
    </details>
  );
}
