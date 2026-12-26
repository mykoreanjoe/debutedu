import type { Metadata } from 'next';
import "./globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransitionWrapper from '@/components/PageTransitionWrapper';
import FloatingInquiryButton from "@/components/FloatingInquiryButton";
import VisitorAnalytics from "@/components/VisitorAnalytics";

import { origin, brand } from './siteInfo';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: brand,
  description: '서울 양천구 신정동 데뷰영어학원의 수업 과정과 학습 관리, 시간표를 안내합니다.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <meta
          name="naver-site-verification"
          content="e9f7c31bafdaa9baf8373b13df3af5c1540dff2c"
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background antialiased"
        )}
      >
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <PageTransitionWrapper>
            {children}
          </PageTransitionWrapper>
          <Footer />
          <VisitorAnalytics />
          <FloatingInquiryButton />
        </div>
      </body>
    </html>
  );
}
