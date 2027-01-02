'use client';

import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';

const url = process.env.NEXT_PUBLIC_DEBUT_AUTH_URL;
const key = process.env.NEXT_PUBLIC_DEBUT_AUTH_PUBLISHABLE_KEY;
const enabled = !!url && key?.startsWith('sb_publishable_');
const providers = ['kakao', 'google'] as const;
type Provider = typeof providers[number];

function connect() {
  if (!url || !key || !enabled) throw new Error('Missing configuration');
  return createClient(url, key, {
    auth: { flowType: 'pkce', detectSessionInUrl: false, storage: window.sessionStorage }
  });
}
let client: ReturnType<typeof connect> | undefined;
function auth() {
  return (client ??= connect()).auth;
}

function useLogin() {
  const [signedIn, setSignedIn] = useState<boolean>();
  useEffect(() => {
    if (!enabled) return;
    const { data } = auth().onAuthStateChange((_, session) => setSignedIn(!!session));
    return () => data.subscription.unsubscribe();
  }, []);
  return signedIn;
}

export function AccountLink({ close, className }: { close: () => void, className: string }) {
  const signedIn = useLogin();
  return enabled ? <Link href="/login" onClick={close} className={className}>{signedIn ? '내 계정' : '로그인'}</Link> : null;
}

const button = 'w-full min-h-12 rounded-xl font-bold disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-blue-700';
const input = 'mt-1 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal';
const primary = button + ' bg-[#102A43] text-white hover:bg-blue-900';

export default function AcademyAuth() {
  const signedIn = useLogin();
  const [active, setActive] = useState<Provider[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const params = new URLSearchParams(location.search);
    const code = params.get('code');
    const failed = params.has('error') || location.hash.includes('error=');
    if (failed || code) history.replaceState(history.state, '', '/login');
    if (failed) setError('간편 로그인이 취소되었거나 완료되지 않았습니다.');
    else if (code) {
      setBusy(true);
      auth().exchangeCodeForSession(code).then(({error}) => {
        if (error) setError('로그인 시간이 만료되었습니다. 같은 탭에서 다시 시작해 주세요.');
      }).catch(() => setError('연결을 확인하고 다시 시도해 주세요.')).finally(() => setBusy(false));
    }
    const controller = new AbortController();
    fetch(url + '/auth/v1/settings', {headers: {apikey: key!}, signal: controller.signal, cache: 'no-store'})
      .then(res => res.json()).then(settings => setActive(providers.filter(p => settings.external?.[p] === true)))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  async function run(action: () => Promise<string | void>) {
    if (busy) return;
    setBusy(true);
    setError('');
    try { setError(await action() || ''); }
    catch { setError('네트워크 연결을 확인한 후 다시 시도해 주세요.'); }
    finally { setBusy(false); }
  }

  function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const id = String(form.get('username')).trim().toLowerCase();
    void run(async () => {
      if (!/^[a-z0-9_-]{3,32}$/.test(id)) return '아이디는 영문, 숫자, 밑줄, 하이픈으로 3~32자입니다.';
      const { error } = await auth().signInWithPassword({
        email: id + '@accounts.debutedu.com', password: String(form.get('password'))
      });
      if (error) return error.status === 429 ? '잠시 후 다시 시도해 주세요.' : '학원 아이디와 비밀번호를 확인해 주세요.';
    });
  }

  return <section className="bg-slate-50 px-4 py-12 sm:py-20">
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-[#102A43] shadow-sm sm:p-9">
      <p className="text-xs font-bold tracking-widest text-blue-800">DEBUT LANGUAGE SCHOOL</p>
      <h1 className="mt-2 mb-6 text-3xl font-extrabold">{signedIn ? '내 계정' : '로그인'}</h1>
      {!enabled ? <p>로그인 서비스를 준비하고 있습니다.</p> : signedIn === undefined ? <p>계정을 확인하고 있습니다.</p> :
      signedIn ? <div className="space-y-4">
        <p>로그인되었습니다. 공용 기기에서는 사용 후 로그아웃해 주세요.</p>
        <Link className={primary + ' flex items-center justify-center'} href="/study-room">온라인 학습관으로</Link>
        <button className={button + ' border'} disabled={busy} onClick={() => run(async () => {
          const {error} = await auth().signOut({scope: 'local'});
          if (error) return '로그아웃에 실패했습니다. 다시 시도해 주세요.';
        })}>로그아웃</button>
      </div> : <>
        <form method="post" onSubmit={login} className="space-y-4">
          <label className="block font-semibold">학원 아이디<input className={input} name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} required maxLength={32}/></label>
          <label className="block font-semibold">비밀번호<input className={input} type="password" name="password" autoComplete="current-password" required/></label>
          <button disabled={busy} className={primary}>{busy ? '확인 중…' : '학원 아이디로 로그인'}</button>
        </form>
        <p className="my-5 text-center text-sm text-slate-600">아이디 발급과 비밀번호 재설정은 학원에 문의해 주세요.</p>
        <div className="space-y-3 border-t border-slate-200 pt-5">
          {providers.map(p => <button key={p} disabled={busy || !active.includes(p)}
            className={button + (p === 'kakao' ? ' bg-[#FEE500] text-black' : ' border border-slate-300')}
            onClick={() => run(async () => {
              const {error} = await auth().signInWithOAuth({provider:p, options:{redirectTo:location.origin + '/login'}});
              if (error) return '간편 로그인을 시작할 수 없습니다.';
            })}>{p === 'kakao' ? '카카오 로그인' : 'Google로 로그인'}{!active.includes(p) && ' · 준비 중'}</button>)}
        </div>
      </>}
      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    </div>
  </section>;
}
