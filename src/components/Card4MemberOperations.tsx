import React from 'react';
import { User, TrendingUp } from 'lucide-react';
import { DotGridBackground } from './DotGridBackground';

export const Card4MemberOperations: React.FC = () => {
  return (
    <div className="relative w-full h-[270px] flex items-center justify-center p-2">
      <DotGridBackground />

      {/* Main Base Card */}
      <div className="relative w-full max-w-[210px] h-[240px] bg-white rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-3 flex flex-col justify-between overflow-visible">
        {/* Card Header */}
        <div className="flex items-center justify-between w-full border-b border-gray-50 pb-1.5">
          <div className="flex items-center gap-1.5">
            <User size={12} className="text-emerald-500" />
            <span className="text-[9.5px] font-medium text-gray-500 tracking-tight">会员分层运营</span>
          </div>
          {/* Status dot with soft halo */}
          <div className="relative w-3.5 h-3.5 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-emerald-500/15 border border-emerald-500/30"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
          </div>
        </div>

        {/* Center Concentric Radar Rings & Floating Badges */}
        <div className="relative w-full h-[100px] flex items-center justify-center my-auto">
          {/* Outermost subtle stroke ring */}
          <div className="absolute w-[116px] h-[116px] rounded-full border border-emerald-500/15 pointer-events-none"></div>
          {/* Outer ring */}
          <div className="absolute w-[92px] h-[92px] rounded-full border border-emerald-500/25 bg-emerald-50/20 pointer-events-none"></div>
          {/* Middle ring */}
          <div className="absolute w-[68px] h-[68px] rounded-full border border-emerald-500/35 bg-emerald-100/30 pointer-events-none"></div>

          {/* Inner core - Solid & Refined Multi-Layer Member Hierarchy Avatar */}
          <div className="relative w-12 h-12 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 p-[1.5px] shadow-[0_4px_14px_rgba(16,185,129,0.35)] flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden relative">
              {/* Soft background glow */}
              <div className="absolute inset-0 bg-emerald-50/70"></div>

              {/* Custom Solid Layered Users Icon */}
              <svg className="w-7 h-7 relative z-10" viewBox="0 0 28 28" fill="none">
                {/* Left Background Member */}
                <circle cx="8" cy="10.5" r="2.8" fill="#6EE7B7" />
                <path
                  d="M3.5 19.5C3.5 16.5 5.5 15 8 15C9.5 15 10.8 15.6 11.6 16.7C10.6 17.5 10 18.7 10 20H4C3.7 20 3.5 19.8 3.5 19.5Z"
                  fill="#6EE7B7"
                  opacity="0.85"
                />

                {/* Right Background Member */}
                <circle cx="20" cy="10.5" r="2.8" fill="#6EE7B7" />
                <path
                  d="M24.5 19.5C24.5 16.5 22.5 15 20 15C18.5 15 17.2 15.6 16.4 16.7C17.4 17.5 18 18.7 18 20H24C24.3 20 24.5 19.8 24.5 19.5Z"
                  fill="#6EE7B7"
                  opacity="0.85"
                />

                {/* Center Foreground Primary VIP Member */}
                <circle cx="14" cy="9.5" r="3.6" fill="#10B981" />
                <path
                  d="M7.5 21C7.5 17.4 10.4 15.2 14 15.2C17.6 15.2 20.5 17.4 20.5 21C20.5 21.6 20 22 19.4 22H8.6C8 22 7.5 21.6 7.5 21Z"
                  fill="#059669"
                />
                {/* Subtle highlight sheen on chest */}
                <path
                  d="M11 16.5C11.8 15.8 12.8 15.5 14 15.5C15.2 15.5 16.2 15.8 17 16.5C15.8 18.2 14 19 14 19C14 19 12.2 18.2 11 16.5Z"
                  fill="#34D399"
                  opacity="0.6"
                />
              </svg>
            </div>
          </div>

          {/* Orbiting Left Diamond VIP Badge - Solid Refined Faceted Gem */}
          <div className="absolute -left-3 top-5 z-10 w-7 h-7 rounded-xl bg-[#0B1528] border border-slate-700/80 shadow-[0_4px_14px_rgba(11,21,40,0.3)] flex items-center justify-center">
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="none">
              {/* Faceted solid emerald diamond */}
              {/* Top central facet */}
              <polygon points="10,2.5 14.5,6.5 5.5,6.5" fill="#34D399" />
              {/* Top left facet */}
              <polygon points="5.5,6.5 2,6.5 4.5,2.5 10,2.5" fill="#6EE7B7" opacity="0.8" />
              {/* Top right facet */}
              <polygon points="14.5,6.5 18,6.5 15.5,2.5 10,2.5" fill="#10B981" />
              {/* Bottom center main pavilion */}
              <polygon points="10,17.5 5.5,6.5 14.5,6.5" fill="#059669" />
              {/* Bottom left pavilion */}
              <polygon points="10,17.5 2,6.5 5.5,6.5" fill="#047857" />
              {/* Bottom right pavilion */}
              <polygon points="10,17.5 14.5,6.5 18,6.5" fill="#065F46" />
              {/* Glistening point */}
              <circle cx="10" cy="6.5" r="0.8" fill="#FFFFFF" />
            </svg>
          </div>

          {/* Orbiting Right Refresh / Repurchase Retention Badge - Solid Curved Flow */}
          <div className="absolute -right-3 top-5 z-10 w-7 h-7 rounded-xl bg-white border border-gray-100 shadow-[0_4px_14px_rgba(0,0,0,0.08)] flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 20 20" fill="none">
              {/* Top Solid Curved Arrow */}
              <path
                d="M10 3.5C13.6 3.5 16.5 6.4 16.5 10C16.5 10.8 16.3 11.6 16 12.3L14.2 11.2C14.4 10.8 14.5 10.4 14.5 10C14.5 7.5 12.5 5.5 10 5.5H8.2L9.6 6.9L8.2 8.3L4.4 4.5L8.2 0.7L9.6 2.1L8.2 3.5H10Z"
                fill="#10B981"
              />
              {/* Bottom Solid Curved Arrow */}
              <path
                d="M10 16.5C6.4 16.5 3.5 13.6 3.5 10C3.5 9.2 3.7 8.4 4 7.7L5.8 8.8C5.6 9.2 5.5 9.6 5.5 10C5.5 12.5 7.5 14.5 10 14.5H11.8L10.4 13.1L11.8 11.7L15.6 15.5L11.8 19.3L10.4 17.9L11.8 16.5H10Z"
                fill="#059669"
              />
            </svg>
          </div>
        </div>

        {/* Bottom Section: Trend Chart with Professional Spline */}
        <div className="relative w-full mt-auto">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[8.5px] text-gray-400 font-medium tracking-tight">复购提升趋势</span>
            <span className="inline-flex items-center gap-0.5 text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200/50">
              <TrendingUp size={9} strokeWidth={2.5} />
              +38.5%
            </span>
          </div>

          <div className="relative w-full h-[44px]">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 180 44" fill="none">
              <defs>
                <linearGradient id="memberGradNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                  <stop offset="65%" stopColor="#10B981" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Background Reference Grid Lines (Left Side) */}
              <line x1="8" y1="12" x2="65" y2="12" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />
              <line x1="8" y1="22" x2="65" y2="22" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />
              <line x1="8" y1="32" x2="65" y2="32" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />

              {/* Smooth Gradient Area below curve */}
              <path
                d="M 8 38 
                   C 32 37, 52 32, 72 26 
                   C 96 19, 122 13, 142 9 
                   C 154 6.5, 164 5.5, 172 5
                   L 172 44
                   L 8 44
                   Z"
                fill="url(#memberGradNew)"
              />

              {/* Main Smooth Monotonic Upward Curve */}
              <path
                d="M 8 38 
                   C 32 37, 52 32, 72 26 
                   C 96 19, 122 13, 142 9 
                   C 154 6.5, 164 5.5, 172 5"
                stroke="#10B981"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data dots precisely aligned along the smooth path */}
              <circle cx="8" cy="38" r="2" fill="#10B981" />
              <circle cx="48" cy="33" r="1.8" fill="#10B981" stroke="#FFFFFF" strokeWidth="0.8" />
              <circle cx="88" cy="22" r="1.8" fill="#10B981" stroke="#FFFFFF" strokeWidth="0.8" />
              <circle cx="128" cy="12" r="1.8" fill="#10B981" stroke="#FFFFFF" strokeWidth="0.8" />

              {/* Peak Point with Multi-Layer Glow Ring */}
              <circle cx="172" cy="5" r="5" fill="#10B981" fillOpacity="0.15" />
              <circle cx="172" cy="5" r="2.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

