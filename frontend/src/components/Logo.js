import React from 'react';

const Logo = ({ size = 40 }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer hexagon */}
        <path
          d="M20 2L32 9V23L20 30L8 23V9L20 2Z"
          stroke="var(--brand-primary)"
          strokeWidth="2"
          fill="transparent"
        />
        
        {/* Inner core circle */}
        <circle
          cx="20"
          cy="16"
          r="6"
          fill="var(--brand-primary)"
          opacity="0.8"
        />
        
        {/* Core accent lines */}
        <path
          d="M14 16H26M20 10V22"
          stroke="#000000"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Bottom accent */}
        <rect
          x="18"
          y="28"
          width="4"
          height="8"
          fill="var(--brand-primary)"
          opacity="0.6"
        />
      </svg>
      
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{ 
          fontSize: size * 0.6, 
          fontWeight: 700, 
          color: 'var(--brand-primary)',
          letterSpacing: '1px'
        }}>
          QORE
        </span>
        <span style={{ 
          fontSize: size * 0.35, 
          fontWeight: 400, 
          color: 'var(--text-secondary)',
          letterSpacing: '2px'
        }}>
          TEAM
        </span>
      </div>
    </div>
  );
};

export default Logo;