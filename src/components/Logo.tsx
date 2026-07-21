import React from 'react';

interface LogoProps {
  darkMode?: boolean;
}

export function Logo({ darkMode = true }: LogoProps) {
  return (
    <div className="flex items-center gap-2 select-none group cursor-pointer">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 90 50" 
        className="w-12 h-auto text-[#ff0055]" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        style={{ color: '#ff0055' }}
      >
        <path d="M 20 12 L 5 25 L 20 38" />
        <path d="M 38 46 L 50 4" />
        <path d="M 68 12 L 83 25 L 68 38" />
      </svg>
      
      <span className={`text-2xl tracking-tight -ml-1 transition-colors ${darkMode ? 'text-white' : 'text-slate-900'}`}>
        <span className="font-bold">Dev</span>Blog
      </span>
    </div>
  );
}