import React from 'react';

const BackgroundSVG = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1400 900" 
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Gradient definitions for smoother paths */}
        <defs>
          <linearGradient id="pathGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="20%" stopColor="#3B82F6" stopOpacity="0.4" />
            <stop offset="80%" stopColor="#06B6D4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
          </linearGradient>
          
          <linearGradient id="pathGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
            <stop offset="30%" stopColor="#10B981" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Main flowing path with gradient */}
        <path 
          d="M-100 450 C200 300 400 200 700 350 C1000 500 1200 300 1500 400" 
          stroke="url(#pathGradient1)" 
          strokeWidth="3" 
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Secondary path */}
        <path 
          d="M-150 650 C150 500 350 400 650 580 C950 760 1150 500 1450 600" 
          stroke="url(#pathGradient2)" 
          strokeWidth="2" 
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Subtle background path */}
        <path 
          d="M-50 250 C250 150 500 100 800 200 C1100 300 1300 150 1400 250" 
          stroke="#374151" 
          strokeWidth="1" 
          fill="none"
          strokeLinecap="round"
          opacity="0.3"
        />
        
        {/* Flowing particles/dots */}
        <g opacity="0.6">
          <circle cx="200" cy="380" r="2" fill="#3B82F6" />
          <circle cx="500" cy="280" r="1.5" fill="#06B6D4" />
          <circle cx="800" cy="350" r="2.5" fill="#3B82F6" />
          <circle cx="1100" cy="420" r="1" fill="#10B981" />
        </g>
        
        {/* Additional flowing elements */}
        <g opacity="0.4">
          <circle cx="350" cy="520" r="1" fill="#06B6D4" />
          <circle cx="650" cy="580" r="1.5" fill="#10B981" />
          <circle cx="950" cy="630" r="1" fill="#3B82F6" />
        </g>
      </svg>
      
      {/* Subtle corner glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-500/8 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-500/6 to-transparent blur-3xl" />
    </div>
  );
};

export default BackgroundSVG;