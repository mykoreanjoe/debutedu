import React from 'react';
import AnimatedSection from './AnimatedSection';

type SectionTitleProps = {
  icon?: React.ElementType;
  title: string;
  subtitle: string;
  iconColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  as?: 'h1' | 'h2';
};

const SectionTitle: React.FC<SectionTitleProps> = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  iconColor="text-blue-600", 
  titleColor="text-gray-800", 
  subtitleColor="text-gray-600",
  as: HeadingTag = 'h2' 
}) => (
  <AnimatedSection>
    <div className="text-center mb-8 md:mb-10">
      {Icon && <Icon className={`size-10 mx-auto mb-3 ${HeadingTag==='h1'?'text-blue-800':iconColor}`} />}
      <HeadingTag className={`text-[1.75rem] md:text-4xl tracking-tight font-extrabold mb-3 ${HeadingTag==='h1'?'text-[#102A43]':titleColor}`}>{title}</HeadingTag>
      <p className={`md:text-lg max-w-3xl mx-auto ${subtitleColor}`}>{subtitle}</p>
    </div>
  </AnimatedSection>
);

export default SectionTitle; 