import React from 'react';
import { DotGridBackground } from './DotGridBackground';

export const Card3CampaignStrategy: React.FC = () => {
  return (
    <div className="relative w-full h-[270px] flex items-center justify-center p-2">
      <DotGridBackground />

      {/* Main Base Card */}
      <div className="relative w-full max-w-[210px] h-[240px] bg-white rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-3 flex flex-col justify-between overflow-visible">
        {/* Card Header inside sheet */}
        <div className="w-full pb-1">
          <div className="flex items-center justify-between w-full">
            <span className="text-[10px] font-medium text-gray-400 tracking-tight">活动策略规划中...</span>
            {/* Status dot with soft halo */}
            <div className="relative w-4 h-4 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-emerald-500/15 border border-emerald-500/30"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </div>
          </div>
          {/* Skeleton lines under header */}
          <div className="mt-1.5 space-y-1">
            <div className="w-24 h-1 bg-gray-100 rounded-full"></div>
            <div className="w-8 h-1 bg-gray-100/70 rounded-full"></div>
          </div>
        </div>

        {/* Floating Middle Process Stages Capsule Card */}
        <div className="relative z-10 w-[114%] -ml-[7%] my-auto bg-white/95 backdrop-blur-xs rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.06)] py-3 px-3">
          <div className="flex items-center justify-between relative">
            {/* Stage 1: 蓄水期 */}
            <div className="flex flex-col items-center text-center z-10 w-1/3">
              {/* Soft circular base */}
              <div className="w-9 h-9 rounded-full bg-gradient-to-b from-gray-50 to-gray-100/80 border border-gray-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-center mb-1.5">
                {/* Clean Document / File Icon */}
                <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="none">
                  {/* Document Body with Folded Top Right Corner */}
                  <path
                    d="M6 3.5C4.89543 3.5 4 4.39543 4 5.5V18.5C4 19.6046 4.89543 20.5 6 20.5H18C19.1046 20.5 20 19.6046 20 18.5V9.5L14 3.5H6Z"
                    fill="currentColor"
                  />
                  {/* Folded Corner flap highlight */}
                  <path
                    d="M14 3.5V8.5C14 9.05228 14.4477 9.5 15 9.5H20L14 3.5Z"
                    fill="#94A3B8"
                  />
                  {/* Content Lines */}
                  <path
                    d="M8 12.5H14M8 15.5H16"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="text-[10px] font-bold text-gray-800 tracking-tight">蓄水期</span>
            </div>

            {/* Dotted green connector 1 */}
            <div className="flex-1 border-t-2 border-dotted border-emerald-400/90 mx-1 -mt-4.5"></div>

            {/* Stage 2: 爆发期 (Highlighted Rocket with Multi-Layer Glow Rings) */}
            <div className="flex flex-col items-center text-center z-10 w-1/3">
              {/* Concentric Glow Rings Container */}
              <div className="relative w-11 h-11 flex items-center justify-center mb-0.5">
                {/* Outermost halo ring */}
                <div className="absolute inset-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 pointer-events-none"></div>

                {/* Middle soft halo & stroke ring */}
                <div className="absolute w-[36px] h-[36px] rounded-full bg-emerald-500/20 border border-emerald-500/40 pointer-events-none"></div>

                {/* Inner solid emerald core */}
                <div className="relative z-10 w-7.5 h-7.5 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_3px_10px_rgba(16,185,129,0.45)]">
                  {/* Modern Sleek Rocket Icon pointing top-right */}
                  <svg className="w-4 h-4 transform -rotate-45" viewBox="0 0 24 24" fill="none">
                    {/* Main Fuselage */}
                    <path
                      d="M12 2.5C12 2.5 17 6 17 12.5C17 15.5 15.8 18 14.5 19.5L12 18L9.5 19.5C8.2 18 7 15.5 7 12.5C7 6 12 2.5 12 2.5Z"
                      fill="#FFFFFF"
                    />
                    {/* Left & Right Aero Wings */}
                    <path d="M7 13.5L3.5 17L7 17.5V13.5Z" fill="#E2E8F0" />
                    <path d="M17 13.5L20.5 17L17 17.5V13.5Z" fill="#E2E8F0" />
                    {/* Center Porthole */}
                    <circle cx="12" cy="10" r="1.8" fill="#10B981" />
                    {/* Jet Flame Engine */}
                    <path
                      d="M10 19L12 22.5L14 19H10Z"
                      fill="#FEF08A"
                    />
                  </svg>
                </div>
              </div>
              <span className="text-[10px] font-bold text-gray-800 tracking-tight">爆发期</span>
            </div>

            {/* Dotted green connector 2 */}
            <div className="flex-1 border-t-2 border-dotted border-emerald-400/90 mx-1 -mt-4.5"></div>

            {/* Stage 3: 收割期 */}
            <div className="flex flex-col items-center text-center z-10 w-1/3">
              {/* Soft circular base */}
              <div className="w-9 h-9 rounded-full bg-gradient-to-b from-gray-50 to-gray-100/80 border border-gray-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex items-center justify-center mb-1.5">
                {/* Crisp Shopping Cart Icon */}
                <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="currentColor">
                  {/* Cart Basket with Handle */}
                  <path
                    fillRule="evenodd"
                    d="M2.25 3.75a.75.75 0 01.75-.75h1.86a1.5 1.5 0 011.45 1.11L6.78 6H19.5a1.5 1.5 0 011.42 1.98l-2.25 6.75A1.5 1.5 0 0117.25 15.75H8.72l-.33 1.32a.75.75 0 01-.73.57H5.25a.75.75 0 010-1.5h1.72l1.9-7.58-.45-1.81H3a.75.75 0 01-.75-.75z"
                    clipRule="evenodd"
                  />
                  {/* Wheels */}
                  <circle cx="9" cy="19.5" r="1.75" />
                  <circle cx="17" cy="19.5" r="1.75" />
                </svg>
              </div>
              <span className="text-[10px] font-bold text-gray-800 tracking-tight">收割期</span>
            </div>
          </div>
        </div>

        {/* Bottom Section: Chart matching the reference image */}
        <div className="relative w-full h-[58px] mt-auto">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 190 60" fill="none">
            <defs>
              <linearGradient id="campaignFillGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
                <stop offset="60%" stopColor="#10B981" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
              </linearGradient>

              {/* Shadow for target ring */}
              <filter id="targetShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#10B981" floodOpacity="0.18" />
              </filter>
            </defs>

            {/* Left Axis Horizontal Grid Lines */}
            <line x1="10" y1="12" x2="60" y2="12" stroke="#F1F5F9" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="10" y1="20" x2="60" y2="20" stroke="#F1F5F9" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="10" y1="28" x2="60" y2="28" stroke="#F1F5F9" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="10" y1="36" x2="60" y2="36" stroke="#F1F5F9" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="10" y1="44" x2="60" y2="44" stroke="#F1F5F9" strokeWidth="1.2" strokeLinecap="round" />

            {/* Mint Green Filled Area Under Curve */}
            <path
              d="M 12 45 
                 C 25 42, 38 41, 46 41 
                 C 56 41, 65 43, 72 43 
                 C 86 43, 96 33, 106 33 
                 C 118 33, 126 33, 134 33 
                 C 146 33, 158 24, 168 15 
                 L 175 15 
                 L 175 56 
                 C 175 58, 173 60, 170 60 
                 L 12 60 
                 Z"
              fill="url(#campaignFillGrad)"
            />

            {/* Smooth Continuous Green Trend Curve */}
            <path
              d="M 12 45 
                 C 25 42, 38 41, 46 41 
                 C 56 41, 65 43, 72 43 
                 C 86 43, 96 33, 106 33 
                 C 118 33, 126 33, 134 33 
                 C 146 33, 158 24, 168 15"
              stroke="#10B981"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Point 0: Start (Left) */}
            <circle cx="12" cy="45" r="2.2" fill="#10B981" />

            {/* Point 1: Gentle rise */}
            <circle cx="46" cy="41" r="2.2" fill="#10B981" />

            {/* Point 2: Slight dip */}
            <circle cx="72" cy="43" r="2.2" fill="#10B981" />

            {/* Point 3: Mid rise / Plateau start */}
            <circle cx="106" cy="33" r="2.2" fill="#10B981" />

            {/* Point 4: Plateau end */}
            <circle cx="134" cy="33" r="2.2" fill="#10B981" />

            {/* Target Ring Base at Peak (cx: 168, cy: 15) */}
            <g filter="url(#targetShadow)">
              {/* Outer soft halo / white base */}
              <circle cx="168" cy="15" r="11" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
              {/* Secondary concentric ring */}
              <circle cx="168" cy="15" r="7.5" fill="#F0FDF4" stroke="#A7F3D0" strokeWidth="0.8" />
              {/* Inner target circle */}
              <circle cx="168" cy="15" r="4" fill="#FFFFFF" stroke="#6EE7B7" strokeWidth="0.8" />
            </g>

            {/* Point 5 / Target Hole center */}
            <circle cx="168" cy="15" r="2.2" fill="#059669" />

            {/* Flagpole & Waving Green Flag */}
            {/* Pole */}
            <line x1="168" y1="15" x2="168" y2="2" stroke="#1E293B" strokeWidth="1.4" strokeLinecap="round" />

            {/* Waving Green Flag */}
            <path
              d="M 168 2 C 172 0.5, 176 4, 180 1.5 C 180 6.5, 175 9, 171 6.5 C 169.5 5.5, 168.5 6, 168 6 Z"
              fill="#10B981"
              stroke="#059669"
              strokeWidth="0.4"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};


