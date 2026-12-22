"use client";

import React, { useState, useEffect, useRef } from 'react';
import { BookHeadphones, Compass, Layers, Lightbulb, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SectionTitle from '@/components/SectionTitle';

import './explore.css';

const StudyRoomPage = () => {
  const [entryError, setEntryError] = useState('');

  React.useEffect(() => {
    const status = new URLSearchParams(window.location.search).get('entry');
    if (status === 'invalid') setEntryError('입장 코드가 맞지 않아요. 데뷰에서 받은 코드를 다시 확인해 주세요.');
    if (status === 'unavailable') setEntryError('지금은 입장 코드를 확인할 수 없어요. 잠시 후 다시 시도해 주세요.');
  }, []);

  return (
    <div className="study-room bg-slate-50 min-h-screen pb-16 pt-4 md:py-24">
      <div className="container mx-auto px-4">
        <style>{`
          @media (max-width: 767px) {
            main:has(> .study-room) { padding-top: 0; }
            main:has(#learning-entry-code:focus) ~ aside.fixed { visibility: hidden; }
          }
        `}</style>
        <h1 className="mb-3 flex items-center justify-center gap-2 text-xl font-bold text-blue-800 md:hidden">
          <BookHeadphones aria-hidden="true" className="size-6" /> 데뷰 학습관
        </h1>
        <div className="hidden md:block">
          <SectionTitle as="h1"
            icon={BookHeadphones}
            title="데뷰 학습관"
            subtitle="재원생은 입장 코드로 학습 지도를 열어요. 학부모님은 아래에서 코드 없이 체험해 보세요."
            iconColor="text-blue-600"
            titleColor="text-blue-800"
          />
        </div>

        <section aria-labelledby="learning-map-title" className="mx-auto mb-8 max-w-md overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-4 text-center text-white shadow-xl md:p-8">
          <span aria-hidden="true" className="mx-auto mb-3 hidden md:flex size-12 items-center justify-center rounded-2xl border border-amber-200/35 bg-amber-200/10 text-amber-200">
            <Compass className="size-7" />
          </span>
          <p className="hidden md:block mb-1 text-sm font-semibold text-amber-200">학습 지도 안내소</p>
          <h2 id="learning-map-title" className="text-lg md:text-2xl font-bold text-white">온라인 학습 지도</h2>
          <p className="hidden md:block mt-2 text-base text-blue-100">
            코드를 입력하고 여우 탐험가와 함께 오늘의 학습을 시작해 보세요.
          </p>
          <form method="post" action="/study-room/entry" className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-left md:mt-5 md:block">
            <label htmlFor="learning-entry-code" className="col-span-2 block text-sm md:text-base font-semibold text-blue-50">
              데뷰에서 받은 입장 코드
            </label>
            <Input
              id="learning-entry-code"
              name="code"
              type="password"
              enterKeyHint="go"
              required
              autoComplete="off"
              maxLength={32}
              aria-invalid={Boolean(entryError)}
              aria-describedby={entryError ? 'learning-entry-error' : undefined}
              placeholder="입장 코드를 입력하세요"
              className="min-w-0 md:mt-2 h-11 bg-white text-base text-slate-950"
            />
            {entryError && <p id="learning-entry-error" role="alert" className="col-span-2 row-start-3 md:mt-2 text-sm text-rose-200">{entryError}</p>}
            <Button type="submit" className="md:mt-3 min-h-11 w-full bg-amber-200 text-base font-bold text-slate-950 hover:bg-amber-100">
              <span className="md:hidden">입장</span>
              <span className="hidden md:inline">학습 지도 열기</span>
            </Button>
          </form>
          <p className="mt-3 text-sm text-blue-100">입장 후 학습관 접근 권한이 있는 계정의 로그인이 필요할 수 있어요.</p>
        </section>

        <Explore />
      </div>
    </div>
  );
};

export default StudyRoomPage;

const names=['보카365','수능배경지식365','ORT365']
const icons=[Layers,Lightbulb,BookOpen]
const ids=['voca','knowledge','ort']

const pages=[
 ['predict','Can you predict the weather?','날씨를 예측할 수 있니?','pre 미리 + dict 말하다 → 예측하다'],
 ['preview','Watch a preview of the movie.','영화 예고편을 보세요.','pre 미리 + view 보다 → 미리 보기'],
 ['rewrite','Please rewrite the last line.','마지막 줄을 다시 써 주세요.','re 다시 + write 쓰다 → 다시 쓰다'],
 ['영화표 한 장','You bought a movie ticket. You cannot get your money back.','영화표를 샀어요. 환불은 안 돼요.','🎟️'],
 ['영화가 지루하다면?','Halfway through the movie, you feel bored. You could go outside and play.','영화를 반쯤 봤는데 지루해요. 나가서 놀 수도 있어요.','🎬'],
 ['지금부터의 선택','Your ticket money is gone either way. What should you do next?','어느 쪽을 선택해도 표 값은 돌아오지 않아요. 이제 어떻게 할까요?','⚖️'],
 ['Pip’s Red Ball','Pip has a red ball.','핍에게 빨간 공이 있어요.',''],
 ['Oh no!','Oh no! The ball rolls under the bench.','이런! 공이 벤치 밑으로 굴러가요.',''],
 ['Out it comes!','Pip gets a stick. Out comes the ball!','핍이 막대기를 가져와요. 공이 쏙 나와요!','']
]
const tests=[
 ['다시 읽다를 영어로 만들면?',['preview','reread','predict'],1,'re는 다시, read는 읽다예요. rewrite와 같은 원리예요.'],
 ['매몰 비용에 끌리지 않는 선택은?',['표 값이 아까우니 끝까지 본다','무조건 밖으로 나간다','남은 시간을 어떻게 쓰면 좋을지 비교한다'],2,'돌려받지 못하는 표 값은 매몰 비용이에요. 선택할 때는 지금부터 얻을 즐거움을 비교해요.'],
 ['Where did the ball roll?',['Under the bench.','On the bench.','Into a box.'],0,'under는 아래에라는 뜻이에요. 핍은 막대기로 벤치 밑에서 공을 꺼냈어요.']
] as const
function Explore(){
 const [tab,A]=useState(-1),[p,P]=useState(0),[ko,K]=useState(false),[ans,B]=useState(-1)
 const audio=useRef<HTMLAudioElement>(null)
 function move(n:number){audio.current?.pause();P(n);K(false);B(-1)}
 useEffect(()=>{function sync(){A(ids.indexOf(location.hash.slice(1)));move(0)}
 sync();window.addEventListener('hashchange',sync);return ()=>window.removeEventListener('hashchange',sync)},[])
 const index=tab*3+p,item=pages[index],test=tests[tab]
 return <section id="explore" className="trybox"><h2>학부모 체험하기</h2><p>입장 코드 없이 원하는 수업을 선택해 보세요.</p>
 <div className="trytabs">{names.map((x,i)=>{const Icon=icons[i];return <a id={ids[i]} key={x} href={'#'+ids[i]} aria-current={tab===i?'page':undefined} onClick={()=>{if(tab===i)move(0)}}><Icon size={21}/><b>{x}</b><small>{['어원 학습','개념 읽기','그림책 읽기'][i]}</small></a>})}</div>
 {tab>=0?<div className="lesson">
 <div className="tray"><b>{names[tab]} · {tab===2?'데뷰 창작 체험':'미니 체험'}</b><span>{p+1} / 4</span></div>
 {p<3?<><h2>{item[0]}</h2>
 {tab===2?<svg viewBox="0 0 360 120" role="img" aria-label={item[2]}><rect width="360" height="120" fill="#dff5ff"/><circle cx="315" cy="24" r="16" fill="#ffd35c"/><path d="M0 76Q100 42 360 72V120H0" fill="#b4de98"/><path d="M213 43H307M213 58H307M220 58V92M300 58V92" stroke="#996143" strokeWidth="9" strokeLinecap="round"/><ellipse cx="80" cy="77" rx="30" ry="24" fill="#ffaf54"/><circle cx="90" cy="48" r="26" fill="#ffbd65"/><ellipse cx="69" cy="45" rx="11" ry="24" fill="#995d39"/><circle cx="99" cy="41" r="3"/><ellipse cx="111" cy="56" rx="13" ry="9" fill="#fff"/><circle cx="121" cy="53" r="5"/>{p===2&&<path d="M102 70L255 92" stroke="#775139" strokeWidth="5"/>}<circle cx={[128,259,171][p]} cy="85" r="13" fill="#e44143"/></svg>:<div className="cue">{item[3]}</div>}
 <div className="phrase">{item[1]}</div>{ko&&<p>{item[2]}</p>}
 <audio ref={audio} controls preload="none" aria-label="영어 듣기" src={'https://learn.debutedu.com/try/'+index+'.mp3'}/>
 <div className="tray"><button disabled={!p} onClick={()=>move(p-1)}>이전</button><button onClick={()=>K(!ko)}>뜻 {ko?'닫기':'보기'}</button><button onClick={()=>move(p+1)}>{p===2?'확인 문제':'다음'} →</button></div></>:<>
 <h2>{test[0]}</h2>{test[1].map((s,i)=><button key={s} className="choice" disabled={ans===test[2]} onClick={()=>B(i)}>{i+1}. {s}</button>)}
 <p role="status">{ans===test[2]?'정답! '+test[3]:ans>=0?'다시 생각해 보세요. 다른 답을 골라 보세요.':''}</p>
 <div className="tray"><button onClick={()=>move(0)}>다시 체험</button><a href="#explore">다른 체험 선택</a></div></>}
 </div>:null}</section>
}
