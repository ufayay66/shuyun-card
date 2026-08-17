import React from 'react';

export const DotGridBackground: React.FC<{ className?: string }> = ({ className = 'absolute inset-0 pointer-events-none' }) => {
  return (
    <svg className={className} width="100%" height="100%" fill="none">
      <defs>
        <pattern id="dot-pattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.75" fill="#E2E8F0" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dot-pattern)" />
    </svg>
  );
};
