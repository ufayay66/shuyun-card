import React from 'react';
import { Command, Sparkles } from 'lucide-react';
import { DotGridBackground } from './DotGridBackground';

export const Card1MarketInsights: React.FC = () => {
  return (
    <div className="relative w-full h-[270px] flex items-center justify-center p-2">
      <DotGridBackground />

      {/* Main Base Card / Sheet */}
      <div className="relative w-full max-w-[210px] h-[240px] bg-white rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-3 flex flex-col justify-between overflow-visible">
        {/* Card Header inside sheet */}
        <div className="w-full pb-1">
          <div className="flex items-center justify-between w-full">
            <span className="text-[10px] font-medium text-gray-400 tracking-tight">Market Overview</span>
            {/* Status dot with soft halo */}
            <div className="relative w-4 h-4 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-emerald-500/15 border border-emerald-500/30"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
            </div>
          </div>
          {/* Skeleton lines under header */}
          <div className="mt-1.5 space-y-1">
            <div className="w-24 h-1 bg-gray-100 rounded-full"></div>
            <div className="w-14 h-1 bg-gray-100/70 rounded-full"></div>
          </div>
        </div>

        {/* Floating Middle Capsule */}
        <div className="relative z-10 w-[112%] -ml-[6%] my-auto">
          <div className="w-full bg-white/95 backdrop-blur-xs rounded-full py-1.5 px-3 border border-gray-100/90 shadow-[0_8px_22px_rgba(0,0,0,0.06)] flex items-center justify-between">
            {/* Dark Line Chart Badge with Grid */}
            <div className="relative w-7 h-7 rounded-full bg-[#0A1629] flex items-center justify-center shadow-xs shrink-0 overflow-hidden border border-slate-800/80">
              {/* Subtle grid lines inside badge */}
              <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 28 28">
                <line x1="7" y1="0" x2="7" y2="28" stroke="#38BDF8" strokeWidth="0.5" />
                <line x1="14" y1="0" x2="14" y2="28" stroke="#38BDF8" strokeWidth="0.5" />
                <line x1="21" y1="0" x2="21" y2="28" stroke="#38BDF8" strokeWidth="0.5" />
                <line x1="0" y1="9" x2="28" y2="9" stroke="#38BDF8" strokeWidth="0.5" />
                <line x1="0" y1="19" x2="28" y2="19" stroke="#38BDF8" strokeWidth="0.5" />
              </svg>
              {/* White zigzag trendline */}
              <svg className="relative z-10 w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2.5 11.5L6 8L9.5 11L14 4.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Dotted Link 1 */}
            <div className="flex-1 border-t border-dashed border-emerald-300 mx-1.5"></div>

            {/* AI Command Badge with concentric multi-layer halo */}
            <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 rounded-full border border-emerald-500/20 bg-emerald-500/8 pointer-events-none"></div>
              <div className="absolute w-[32px] h-[32px] rounded-full bg-emerald-500/18 border border-emerald-500/35 pointer-events-none"></div>
              <div className="relative z-10 w-6.5 h-6.5 rounded-full bg-emerald-500 flex items-center justify-center text-white shadow-[0_2px_8px_rgba(16,185,129,0.4)]">
                <Command size={12} strokeWidth={2.5} className="text-white" />
              </div>
            </div>

            {/* Dotted Link 2 */}
            <div className="flex-1 border-t border-dashed border-emerald-300 mx-1.5"></div>

            {/* Histogram Badge */}
            <div className="w-7 h-7 rounded-full bg-gray-50/90 flex flex-col items-center justify-center shrink-0 border border-gray-100">
              <div className="flex items-end justify-center gap-[2px] h-3.5">
                <div className="w-[3px] h-2 bg-emerald-400 rounded-xs"></div>
                <div className="w-[3px] h-3.5 bg-emerald-500 rounded-xs"></div>
                <div className="w-[3px] h-2.5 bg-emerald-400 rounded-xs"></div>
              </div>
              <div className="w-4 h-[1px] bg-slate-800 mt-[1.5px]"></div>
            </div>
          </div>
        </div>

        {/* Bottom Section: AI Insights Pill + Accurate Wave Area Chart */}
        <div className="relative w-full h-[88px] mt-auto">
          {/* AI Insights Floating Pill */}
          <div className="absolute left-[38px] top-[-8px] z-20 inline-flex items-center gap-1.5 bg-[#0B1528] text-white rounded-full py-1.5 px-3 shadow-[0_6px_18px_rgba(11,21,40,0.3)] border border-slate-800/80">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-800 flex items-center justify-center">
              <Sparkles size={9} className="text-white fill-white" />
            </div>
            <span className="text-[9px] font-semibold tracking-wide text-white">AI Insights</span>
          </div>

          {/* SVG Chart with exact curve coordinates matching reference */}
          <div className="relative w-full h-full">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 230 90" fill="none">
              <defs>
                <linearGradient id="insightsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
                  <stop offset="60%" stopColor="#10B981" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Background Reference Grid Lines (Left Side) */}
              <line x1="12" y1="42" x2="70" y2="42" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />
              <line x1="12" y1="52" x2="70" y2="52" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />
              <line x1="12" y1="62" x2="70" y2="62" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />
              <line x1="12" y1="72" x2="70" y2="72" stroke="#F1F5F9" strokeWidth="1" strokeLinecap="round" />

              {/* Gradient Area below curve */}
              <path
                d="M 12 76 
                   C 20 74, 28 72, 34 69
                   C 40 66, 44 63, 50 63
                   C 58 63, 66 64, 74 65
                   C 84 66, 92 73, 102 73
                   C 114 73, 122 67, 130 67
                   C 142 67, 150 71, 160 71
                   C 174 71, 184 60, 194 53
                   C 204 46, 214 36, 222 32
                   L 222 88
                   C 222 90, 220 90, 218 90
                   L 12 90
                   Z"
                fill="url(#insightsAreaGrad)"
              />

              {/* Smooth Continuous Green Trend Line with Exact Inflections */}
              <path
                d="M 12 76 
                   C 20 74, 28 72, 34 69
                   C 40 66, 44 63, 50 63
                   C 58 63, 66 64, 74 65
                   C 84 66, 92 73, 102 73
                   C 114 73, 122 67, 130 67
                   C 142 67, 150 71, 160 71
                   C 174 71, 184 60, 194 53
                   C 204 46, 214 36, 222 32"
                stroke="#10B981"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data points matching reference photo */}
              {/* Point 1: Start (far left) */}
              <circle cx="12" cy="76" r="2" fill="#10B981" />

              {/* Point 2: Initial rise */}
              <circle cx="34" cy="69" r="2" fill="#10B981" />

              {/* Point 3: First Crest */}
              <circle cx="50" cy="63" r="2.2" fill="#10B981" />

              {/* Point 4: Flat transition */}
              <circle cx="74" cy="65" r="1.8" fill="#34D399" />

              {/* Point 5: Valley bottom */}
              <circle cx="102" cy="73" r="2" fill="#10B981" />

              {/* Point 6: Secondary Crest */}
              <circle cx="130" cy="67" r="2" fill="#10B981" />

              {/* Point 7: Dip before steep launch */}
              <circle cx="160" cy="71" r="2" fill="#10B981" />

              {/* Point 8: Mid-way on steep climb */}
              <circle cx="194" cy="53" r="2.2" fill="#10B981" />

              {/* Point 9: Peak */}
              <circle cx="222" cy="32" r="2.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="0.8" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

