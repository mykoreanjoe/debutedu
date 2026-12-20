import { completionStudy } from '@/components/completionStudy';
import React from 'react';
import { CalendarDays, Sun, Award, Info, CheckSquare } from 'lucide-react';
import { pageInfo } from '../siteInfo';
import SectionTitle from '@/components/SectionTitle';
import AnimatedSection from '@/components/AnimatedSection';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';

export const metadata = pageInfo('/timetable');

// 초등부 데이터
const elementaryRegularMWF = [
  { days: "월수금", time: "오후 2:30 ~ 4:05", level: "DK ~ D4" },
  { days: "월수금", time: "오후 4:10 ~ 5:45", level: "D3 ~ D6" },
  { days: "화목", time: "오후 3:00 ~ 5:25", level: "D3 ~ D7" },
  { days: "수요일", time: "오후 5:00 ~ 10:00", level: "수요 클리닉" },
];

const elementaryIntensive = [
  { days: "월수금", time: "오후 6:00 ~ 7:35", level: "인텐시브" },
  { days: "화목", time: "오후 6:00 ~ 8:25", level: "인텐시브" },
];

// 중등부 데이터
const middleSchoolRegular = [
  // 월/금 수업
  { days: "월/금", time: "오후 5:00 ~ 8:00", level: "중등 Master" },
  { days: "월/금", time: "오후 7:00 ~ 10:00", level: "고등 Inter" },
  // 화/목 수업
  { days: "화/목", time: "오후 5:00 ~ 8:00", level: "중등 Master" },
  { days: "화/목", time: "오후 7:00 ~ 10:00", level: "고등 Master" },
];

const middleSchoolClinic = [
  { days: "수요일", time: "오후 5:00 ~ 10:00", level: "수요 클리닉" },
];

const InfoListItem = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start text-sm text-gray-600">
        <CheckSquare className="w-4 h-4 mr-2.5 mt-0.5 flex-shrink-0 text-sky-600" />
        <span>{children}</span>
    </li>
);

export default function TimetablePage() {
  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <AnimatedSection>
            <SectionTitle as="h1"
                icon={CalendarDays}
                title="시간표 안내"
                subtitle="시간표의 종료 시각은 정규 수업 기준입니다. 하원 시각은 수업 종료 후 30분~1시간 뒤입니다."
                iconColor="text-blue-600"
            />
        </AnimatedSection>

        {/* --- 초등부 시간표 --- */}
        <AnimatedSection>
            <section id="elementary" className="mt-12 mb-16">
                <h2 className="text-2xl md:text-3xl font-bold text-sky-700 mb-6 pb-3 border-b-2 border-sky-100 flex items-center">
                    <Sun className="w-8 h-8 mr-3 text-sky-500" />초등부 시간표
                </h2>
                <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-semibold text-sky-700 mb-5">정규</h3>
                            <div className="bg-sky-50/30 rounded-lg p-4">
                                <Table>
                                    <TableCaption className="caption-top text-base font-medium text-sky-700 mb-3">초등부 정규반</TableCaption>
                                    <TableHeader>
                                        <TableRow className="bg-sky-100/50">
                                            <TableHead className="w-[120px] text-sky-900 py-3">요일</TableHead>
                                            <TableHead className="w-[140px] text-sky-900 py-3">시간</TableHead>
                                            <TableHead className="min-w-[120px] text-sky-900 py-3">레벨</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {elementaryRegularMWF.map((c) => (
                                            <TableRow key={`${c.days}-${c.time}`} className="hover:bg-sky-50">
                                                <TableCell className="font-medium text-sky-800 py-3 whitespace-nowrap">{c.days}</TableCell>
                                                <TableCell className="text-sky-700 py-3 whitespace-nowrap">{c.time}</TableCell>
                                                <TableCell className="text-sky-700 py-3 whitespace-nowrap">{c.level}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="text-xl font-semibold text-purple-700 mb-5">인텐시브</h3>
                            <div className="bg-purple-50/30 rounded-lg p-4">
                                <Table>
                                    <TableCaption className="caption-top text-base font-medium text-purple-700 mb-3">초등부 인텐시브반</TableCaption>
                                    <TableHeader>
                                        <TableRow className="bg-purple-100/50">
                                            <TableHead className="w-[120px] text-purple-900 py-3">요일</TableHead>
                                            <TableHead className="w-[140px] text-purple-900 py-3">시간</TableHead>
                                            <TableHead className="min-w-[120px] text-purple-900 py-3">레벨</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {elementaryIntensive.map((c) => (
                                            <TableRow key={`${c.days}-${c.time}`} className="hover:bg-purple-50">
                                                <TableCell className="font-medium text-purple-800 py-3 whitespace-nowrap">{c.days}</TableCell>
                                                <TableCell className="text-purple-700 py-3 whitespace-nowrap">{c.time}</TableCell>
                                                <TableCell className="text-purple-700 py-3 whitespace-nowrap">{c.level}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <h4 className="font-semibold text-gray-700 mb-4 flex items-center">
                            <Info className="w-4 h-4 mr-2 text-sky-600" />참고 사항
                        </h4>
                        <ul className="space-y-2.5">
                            <InfoListItem>교재: 자체/외부 교재 구성</InfoListItem>
                            <InfoListItem>데뷰 데이: 월 1회 토요일 이벤트 행사 진행</InfoListItem>
                            <InfoListItem>모든 학생은 수업 후 30분~1시간 동안 완성학습에 참여하고 과제 검사를 받은 뒤 하원합니다.</InfoListItem>
                            <InfoListItem>수업 시간: 월수금반 95분 수업 (주 3회), 화목반 145분 수업 (주 2회)</InfoListItem>
                        </ul>
                    </div>
                </div>
            </section>
        </AnimatedSection>
        
        {/* --- 중등부 시간표 --- */}
        <AnimatedSection>
            <section id="middle">
                <h2 className="text-2xl md:text-3xl font-bold text-indigo-700 mb-6 pb-3 border-b-2 border-indigo-100 flex items-center">
                    <Award className="w-8 h-8 mr-3 text-indigo-500" />중등부 시간표
                </h2>
                <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-semibold text-indigo-700 mb-5">정규</h3>
                            <div className="bg-indigo-50/30 rounded-lg p-4">
                                <Table>
                                    <TableCaption className="caption-top text-base font-medium text-indigo-700 mb-3">중등부 정규반</TableCaption>
                                    <TableHeader>
                                        <TableRow className="bg-indigo-100/50">
                                            <TableHead className="w-[120px] text-indigo-900 py-3">요일</TableHead>
                                            <TableHead className="w-[140px] text-indigo-900 py-3">시간</TableHead>
                                            <TableHead className="min-w-[120px] text-indigo-900 py-3">레벨</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {middleSchoolRegular.map((c) => (
                                            <TableRow key={`${c.days}-${c.time}`} className="hover:bg-indigo-50">
                                                <TableCell className="font-medium text-indigo-800 py-3 whitespace-nowrap">{c.days}</TableCell>
                                                <TableCell className="text-indigo-700 py-3 whitespace-nowrap">{c.time}</TableCell>
                                                <TableCell className="text-indigo-700 py-3 whitespace-nowrap">{c.level}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold text-red-700 mb-5">클리닉</h3>
                            <div className="bg-red-50/30 rounded-lg p-4">
                                <Table>
                                    <TableCaption className="caption-top text-base font-medium text-red-700 mb-3">중등부 클리닉반</TableCaption>
                                    <TableHeader>
                                        <TableRow className="bg-red-100/50">
                                            <TableHead className="w-[120px] text-red-900 py-3">요일</TableHead>
                                            <TableHead className="w-[140px] text-red-900 py-3">시간</TableHead>
                                            <TableHead className="min-w-[120px] text-red-900 py-3">레벨</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {middleSchoolClinic.map((c) => (
                                            <TableRow key={`${c.days}-${c.time}`} className="hover:bg-red-50">
                                                <TableCell className="font-medium text-red-800 py-3 whitespace-nowrap">{c.days}</TableCell>
                                                <TableCell className="text-red-700 py-3 whitespace-nowrap">{c.time}</TableCell>
                                                <TableCell className="text-red-700 py-3 whitespace-nowrap">
                                                    <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-200">
                                                        {c.level}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-200">
                        <h4 className="font-semibold text-gray-700 mb-4 flex items-center">
                            <Info className="w-4 h-4 mr-2 text-indigo-600" />참고 사항
                        </h4>
                        <ul className="space-y-2.5">
                            <InfoListItem>모든 학생은 수업 후 30분~1시간 동안 완성학습에 참여하고 과제 검사를 받은 뒤 하원합니다.</InfoListItem>
                            <InfoListItem>수요 클리닉: 실력 보충이 필요한 학생은 수요일에 의무적으로 참석해야 합니다. (시간은 학생별 상이)</InfoListItem>
                            <InfoListItem>수업 시간: 정규반 180분 수업 (주 2회)</InfoListItem>
                        </ul>
                    </div>
                </div>
            </section>
        </AnimatedSection>

        {/* --- 완성학습 시간표 --- */}
        <AnimatedSection>
            <section id="completion" className="mt-16">
                <h2 className="text-2xl md:text-3xl font-bold text-emerald-700 mb-6 pb-3 border-b-2 border-emerald-100 flex items-center">
                    <CheckSquare className="w-8 h-8 mr-3 text-emerald-500" />완성학습 안내
                </h2>
                <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-gray-100">
                    <p className="font-semibold text-emerald-800 mb-3">수업 종료 → 완성학습 30분~1시간 → 과제 검사 → 하원</p>
                    <p className="text-gray-700 leading-relaxed">{completionStudy}</p>
                </div>
            </section>
        </AnimatedSection>
      </div>
    </div>
  );
}
