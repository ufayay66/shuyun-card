import React from 'react';

// WeChat / 微信 logo
export const WeChatIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#07C160" />
    <path
      d="M13.2 8.5C9.5 8.5 6.5 11 6.5 14.1C6.5 15.9 7.6 17.5 9.2 18.5L8.5 20.7L11 19.4C11.7 19.6 12.4 19.7 13.2 19.7C13.4 19.7 13.6 19.7 13.8 19.7C13.7 19.2 13.7 18.8 13.7 18.3C13.7 14.7 16.8 11.8 20.6 11.8C20.8 11.8 21 11.8 21.2 11.8C20.3 9.9 17 8.5 13.2 8.5Z"
      fill="white"
    />
    <circle cx="11.2" cy="12.5" r="1.1" fill="#07C160" />
    <circle cx="15.2" cy="12.5" r="1.1" fill="#07C160" />
    <path
      d="M20.6 12.8C17.3 12.8 14.6 15.3 14.6 18.3C14.6 21.3 17.3 23.8 20.6 23.8C21.2 23.8 21.8 23.7 22.4 23.5L24.5 24.6L23.9 22.7C25.3 21.8 26.2 20.2 26.2 18.3C26.2 15.3 23.5 12.8 20.6 12.8Z"
      fill="white"
    />
    <circle cx="19" cy="16.5" r="0.9" fill="#07C160" />
    <circle cx="22.2" cy="16.5" r="0.9" fill="#07C160" />
  </svg>
);

// Douyin / 抖音 logo
export const DouyinIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#161823" />
    {/* Cyan layer */}
    <path
      d="M20.2 10.2c.8.9 1.9 1.5 3.2 1.6v2.1c-1.3 0-2.4-.4-3.4-1.1v6c0 3-2.4 5.4-5.4 5.4-3 0-5.4-2.4-5.4-5.4s2.4-5.4 5.4-5.4c.5 0 1 .07 1.5.2v2.3c-.5-.2-1-.3-1.5-.3-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1 3.1-1.4 3.1-3.1V8.5h2.5c.1 1.2.6 1.3 1.5 1.7z"
      fill="#25F4EE"
      transform="translate(-0.5, 0.3)"
      opacity="0.85"
    />
    {/* Red/Pink layer */}
    <path
      d="M20.2 10.2c.8.9 1.9 1.5 3.2 1.6v2.1c-1.3 0-2.4-.4-3.4-1.1v6c0 3-2.4 5.4-5.4 5.4-3 0-5.4-2.4-5.4-5.4s2.4-5.4 5.4-5.4c.5 0 1 .07 1.5.2v2.3c-.5-.2-1-.3-1.5-.3-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1 3.1-1.4 3.1-3.1V8.5h2.5c.1 1.2.6 1.3 1.5 1.7z"
      fill="#FE2C55"
      transform="translate(0.5, -0.3)"
      opacity="0.85"
    />
    {/* White main layer */}
    <path
      d="M20.2 10.2c.8.9 1.9 1.5 3.2 1.6v2.1c-1.3 0-2.4-.4-3.4-1.1v6c0 3-2.4 5.4-5.4 5.4-3 0-5.4-2.4-5.4-5.4s2.4-5.4 5.4-5.4c.5 0 1 .07 1.5.2v2.3c-.5-.2-1-.3-1.5-.3-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1 3.1-1.4 3.1-3.1V8.5h2.5c.1 1.2.6 1.3 1.5 1.7z"
      fill="white"
    />
  </svg>
);

// Channels / 视频号 logo
export const ShipinhaoIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FA9D3B" />
    {/* Intersecting rings */}
    <path
      d="M12.5 11C10 11 8 13.2 8 16C8 18.8 10 21 12.5 21C14.2 21 15.6 19.9 16.3 18.5C17 19.9 18.4 21 20.1 21C22.6 21 24.6 18.8 24.6 16C24.6 13.2 22.6 11 20.1 11C18.4 11 17 12.1 16.3 13.5C15.6 12.1 14.2 11 12.5 11ZM12.5 13C13.9 13 15 14.3 15 16C15 17.7 13.9 19 12.5 19C11.1 19 10 17.7 10 16C10 14.3 11.1 13 12.5 13ZM20.1 13C21.5 13 22.6 14.3 22.6 16C22.6 17.7 21.5 19 20.1 19C18.7 19 17.6 17.7 17.6 16C17.6 14.3 18.7 13 20.1 13Z"
      fill="white"
    />
    <polygon points="12,14.5 14.8,16 12,17.5" fill="white" />
  </svg>
);

// Xiaohongshu / 小红书 logo
export const XiaohongshuIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#FF2442" />
    {/* Crisp SVG text for 小红书 */}
    <text
      x="16"
      y="18.5"
      textAnchor="middle"
      fill="white"
      fontSize="7.8"
      fontWeight="900"
      fontFamily="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
      letterSpacing="-0.3px"
    >
      小红书
    </text>
  </svg>
);

// Minimalist Luxury Handbag Illustration (Vector 3D style with shadows)
export const LuxuryHandbag: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 140 120" fill="none">
    <defs>
      {/* Soft ground shadow */}
      <radialGradient id="bagShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
        <stop offset="60%" stopColor="#000000" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
      {/* Leather gradients */}
      <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="70%" stopColor="#F1F3F5" />
        <stop offset="100%" stopColor="#E2E6EA" />
      </linearGradient>
      <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="85%" stopColor="#F4F6F8" />
        <stop offset="100%" stopColor="#DDE1E6" />
      </linearGradient>
      <linearGradient id="sideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#D3D8DF" />
        <stop offset="100%" stopColor="#ECEEF1" />
      </linearGradient>
      <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="50%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
      <filter id="subtleShadow" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0f172a" floodOpacity="0.08" />
      </filter>
    </defs>

    {/* Ground drop shadow */}
    <ellipse cx="70" cy="112" rx="46" ry="7" fill="url(#bagShadow)" />

    {/* Handle / Strap */}
    <path
      d="M50 56 C50 20, 90 20, 90 56"
      stroke="#D3D8DF"
      strokeWidth="7"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M50 56 C50 22, 90 22, 90 56"
      stroke="#F8FAFC"
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
    />

    {/* Main Bag Body Trapezoid */}
    <path
      d="M34 56 L106 56 L112 104 C112 107 109 109 106 109 L34 109 C31 109 28 107 28 104 Z"
      fill="url(#bodyGrad)"
      filter="url(#subtleShadow)"
      stroke="#E2E8F0"
      strokeWidth="0.8"
    />

    {/* Side Pleats */}
    <path
      d="M28 104 L34 56 L42 56 L38 108 Z"
      fill="url(#sideGrad)"
      opacity="0.65"
    />
    <path
      d="M112 104 L106 56 L98 56 L102 108 Z"
      fill="url(#sideGrad)"
      opacity="0.65"
    />

    {/* Front Flap */}
    <path
      d="M33 56 L107 56 L105 84 C105 87 103 89 100 89 L40 89 C37 89 35 87 35 84 Z"
      fill="url(#flapGrad)"
      stroke="#DDE1E6"
      strokeWidth="0.8"
    />

    {/* Flap Stitching Detail */}
    <path
      d="M37 58 L103 58 L101 82 C101 84 99 86 97 86 L43 86 C41 86 39 84 39 82 Z"
      stroke="#CBD5E1"
      strokeWidth="0.6"
      strokeDasharray="2 2"
      fill="none"
    />

    {/* Metallic Lock Clasp */}
    <rect
      x="64.5"
      y="82"
      width="11"
      height="14"
      rx="2.5"
      fill="url(#metalGrad)"
      stroke="#94A3B8"
      strokeWidth="0.6"
    />
    {/* Clasp center slot */}
    <rect x="68" y="86" width="4" height="6" rx="1" fill="#64748B" />
  </svg>
);
