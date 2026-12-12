import React from 'react';

interface MarqueeBannerProps {
  items?: string[];
  className?: string;
  bgColor?: string;
  textColor?: string;
}

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({
  items = [
    'AI & Full-Stack Developer',
    'Generative AI & LLMs',
    'Retrieval-Augmented Generation',
    'AI Agents & Tool Use',
    'Computer Vision',
    'Python & TypeScript',
    'B.Tech Computer Science Student',
    'Building Practical Projects'
  ],
  className = '',
  bgColor = 'bg-[#c9f31d]',
  textColor = 'text-[#141410]'
}) => {
  return (
    <div className={`w-full overflow-hidden py-3.5 sm:py-4 select-none ${bgColor} ${textColor} font-kanit font-extrabold uppercase tracking-wider text-sm sm:text-base md:text-lg shadow-lg relative z-20 ${className}`}>
      <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span>{item}</span>
            <span className="opacity-60 font-black text-xl select-none">&bull;</span>
          </div>
        ))}
      </div>
    </div>
  );
};
