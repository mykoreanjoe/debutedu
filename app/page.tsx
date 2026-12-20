import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import AnimatedSection from '@/components/AnimatedSection';
import { ArrowRight, Calendar, MessageSquare } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '목동데뷰영어 | 같이 완성하는 가장 완성도 높은 영어',
  description: '목동 대표 영어학원, 데뷰. 학생 중심의 교육 철학과 체계적인 시스템으로 영어 실력의 완성을 넘어, 학생의 미래를 같이 완성합니다. 레벨테스트 예약 및 상담 신청.',
  openGraph: {
    title: '목동데뷰영어 | 같이 완성하는 가장 완성도 높은 영어',
    description: '데뷰에서 당신의 영어 실력과 미래를 완성하세요. 지금 바로 레벨테스트를 예약하고 차이를 경험해보세요.',
    url: 'https://www.debutedu.com/',
    images: ["/debutlogo.png"],
  },
};

export default function HomePage() {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-white via-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <Link href="/">
              <Image 
                src="/debutlogo.png" 
                alt="데뷰 영어 학원 로고" 
                width={200}
                height={100}
                className="mx-auto mb-8"
                priority
              />
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-800 tracking-tight">
              가장 완성도 높은 영어,
              <br />
              <span className="text-indigo-600">같이 완성합니다.</span>
            </h1>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-md md:text-lg text-gray-700 max-w-2xl mx-auto">
              목동 초·중등 영어 학습, 수업에서 배운 내용을 혼자 설명할 수 있을 때까지 함께합니다.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-[#03C75A] hover:bg-[#03B352] text-white shadow-lg transition-transform transform hover:scale-105">
                <a href="https://booking.naver.com/booking/13/bizes/1068331" target="_blank" rel="noopener noreferrer">
                  <Calendar className="mr-2 h-5 w-5" /> 테스트 예약
                </a>
              </Button>
              <Button asChild size="lg" className="bg-[#FEE500] hover:bg-[#f2da00] text-gray-800 shadow-lg transition-transform transform hover:scale-105">
                <a href="http://pf.kakao.com/_pGxkPn/chat" target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="mr-2 h-5 w-5" /> 카카오톡 상담
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="transition-colors">
                <Link href="/why-debut">
                  데뷰의 교육 방식 <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>
          <a href="#reading" className="mt-6 inline-block rounded py-2 text-sm font-semibold text-blue-800 underline underline-offset-4">
            목동 학부모를 위한 칼럼과 수업 사례 ↓
          </a>
        </div>
      </section>
      <BlogReading />
    </div>
  );
}


const blog = 'https://blog.naver.com/ourdebut';
const reading = [
  {
    topic: '초등 영어 · 수업',
    question: '알파벳은 아는데 처음 보는 단어는 왜 읽기 어려울까요?',
    label: '음절을 익히는 방법',
    post: '223717075673',
  },
  {
    topic: '초등 고학년 · 완성학습과 스공셀테',
    question: '어제 외운 문장, 오늘도 책을 덮고 말할 수 있을까요?',
    label: '스터디카드로 복습한 이야기',
    post: '224499359818',
  },
  {
    topic: '목일중 3학년 · 영어 내신',
    question: '기말고사 추가 지문은 어떻게 공부할까요?',
    label: '목일중 추가 본문 자료',
    post: '224472966000',
  },
];

function BlogReading() {
  return (
    <section id="reading" aria-labelledby="reading-title" className="scroll-mt-24 bg-white px-5 py-14 md:py-20">
      <div className="mx-auto max-w-5xl break-keep">
        <p className="text-sm font-bold text-emerald-800">데뷰 네이버 블로그</p>
        <h2 id="reading-title" className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-4xl">
          목동 학부모님, 요즘 어떤 고민이 있으세요?
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          궁금한 질문을 고르면 데뷰의 칼럼과 수업 사례가 네이버 블로그에서 열립니다.
        </p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {reading.map(({ topic, question, label, post }) => (
            <a key={post} href={blog + '/' + post} target="_blank" rel="noopener"
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-blue-700 md:p-6">
              <span className="text-sm font-semibold text-blue-800">{topic}</span>
              <h3 className="mb-6 mt-3 text-xl font-bold leading-snug text-slate-900">{question}</h3>
              <span className="mt-auto text-sm font-semibold text-emerald-800">{label} ↗</span>
            </a>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-semibold text-blue-800">
          <a className="py-3 hover:underline" href={blog + '/223681232584'} target="_blank" rel="noopener">첫 영어 수업 적응 사례 ↗</a>
          <a className="py-3 hover:underline" href={blog + '/223924053006'} target="_blank" rel="noopener">파닉스반 소개 ↗</a>
          <a className="py-3 hover:underline md:ml-auto" href={blog} target="_blank" rel="noopener">블로그 전체 글 보기 ↗</a>
        </div>
      </div>
    </section>
  );
}
