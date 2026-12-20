"use client";

import React, { useState } from 'react';
import LevelOverview from '@/components/LevelOverview';
import ElementarySection from '@/components/curriculum/ElementarySection';
import MiddleSchoolSection from '@/components/curriculum/MiddleSchoolSection';

export default function CurriculumPage() {
  const [elementary, setElementary] = useState('regular');
  const [middle, setMiddle] = useState('regular');

  function showCourse(index: number) {
    if (index < 2) setElementary(index === 1 ? 'intensive' : 'regular');
    else setMiddle(index === 3 ? 'record' : 'regular');
    const target = document.getElementById(index < 2 ? 'elementary' : 'middle-school-section');
    target?.scrollIntoView({block:'start'});
  }

  return (
    <div className="bg-slate-50">
      <h1 className="sr-only">데뷰 영어 커리큘럼</h1>
      <LevelOverview onSelect={showCourse} />
      <div id="details" className="container mx-auto scroll-mt-20 px-4 py-10 sm:px-6">
        <ElementarySection activeTab={elementary} setActiveTab={setElementary} />
        <MiddleSchoolSection activeTab={middle} setActiveTab={setMiddle} />
      </div>
    </div>
  );
}
