"use client";

import React, { useState } from 'react';
import { BookHeadphones, Compass, Lock, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SectionTitle from '@/components/SectionTitle';

const STUDY_ROOM_PASSWORD = "debutedu";

const StudyRoomPage = () => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [entryError, setEntryError] = useState('');

  React.useEffect(() => {
    const status = new URLSearchParams(window.location.search).get('entry');
    if (status === 'invalid') setEntryError('입장 코드가 맞지 않아요. 데뷰에서 받은 코드를 다시 확인해 주세요.');
    if (status === 'unavailable') setEntryError('지금은 입장 코드를 확인할 수 없어요. 잠시 후 다시 시도해 주세요.');
  }, []);

  const handlePasswordSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password === STUDY_ROOM_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('비밀번호가 일치하지 않습니다.');
      setPassword('');
      setIsAuthenticated(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle as="h1"
          icon={BookHeadphones}
          title="재원생 학습관"
          subtitle="데뷰 학생들을 위한 학습 공간입니다. 온라인 학습 지도를 열거나 기존 스터디룸에 입장할 수 있어요."
          iconColor="text-blue-600"
          titleColor="text-blue-800"
        />

        <section aria-labelledby="learning-map-title" className="mx-auto mb-8 max-w-md overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-6 text-center text-white shadow-xl md:p-8">
          <span aria-hidden="true" className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl border border-amber-200/35 bg-amber-200/10 text-amber-200">
            <Compass className="size-7" />
          </span>
          <p className="mb-1 text-sm font-semibold text-amber-200">학습 지도 안내소</p>
          <h2 id="learning-map-title" className="text-2xl font-bold text-white">데뷰 온라인 학습관</h2>
          <p className="mt-2 text-base text-blue-100">
            코드를 입력하고 여우 탐험가와 함께 오늘의 학습을 시작해 보세요.
          </p>
          <form method="post" action="/study-room/entry" className="mt-5 text-left">
            <label htmlFor="learning-entry-code" className="block font-semibold text-blue-50">
              데뷰에서 받은 입장 코드
            </label>
            <Input
              id="learning-entry-code"
              name="code"
              type="password"
              required
              autoComplete="off"
              maxLength={32}
              aria-invalid={Boolean(entryError)}
              aria-describedby={entryError ? 'learning-entry-error' : undefined}
              placeholder="입장 코드를 입력하세요"
              className="mt-2 h-11 bg-white text-base text-slate-950"
            />
            {entryError && <p id="learning-entry-error" role="alert" className="mt-2 text-sm text-rose-200">{entryError}</p>}
            <Button type="submit" className="mt-3 min-h-11 w-full bg-amber-200 text-base font-bold text-slate-950 hover:bg-amber-100">
              학습 지도 열기
            </Button>
          </form>
          <p className="mt-3 text-sm text-blue-100">입장 후 학습관 접근 권한이 있는 계정의 로그인이 필요할 수 있어요.</p>
        </section>

        <div className="max-w-md mx-auto">
          {!isAuthenticated ? (
            <div className="bg-gradient-to-br from-white to-slate-100 p-8 md:p-10 rounded-2xl shadow-2xl border border-gray-200/80">
              <div className="text-center mb-6">
                <Lock className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">스터디룸 비밀번호 입력</h2>
              </div>
              <form onSubmit={handlePasswordSubmit} className="space-y-6">
                <Input
                  type="password"
                  placeholder="비밀번호를 입력하세요"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  className="text-center text-lg h-12"
                  aria-label="스터디룸 비밀번호"
                />
                {error && <p className="text-red-500 text-sm text-center pt-1">{error}</p>}
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg">
                  입장하기
                </Button>
              </form>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-white to-blue-50 p-8 md:p-12 rounded-2xl shadow-2xl text-center border border-blue-200/50">
              <PartyPopper className="w-16 h-16 text-blue-600 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-blue-800 mb-4">스터디룸에 오신 것을 환영합니다!</h2>
              <p className="text-gray-600 text-lg">현재 학습 콘텐츠가 준비 중입니다. 곧 멋진 모습으로 찾아오겠습니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyRoomPage;
