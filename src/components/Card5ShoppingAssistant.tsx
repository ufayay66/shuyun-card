import React from 'react';
import { Sparkles, TrendingUp, ShoppingCart } from 'lucide-react';
import { DotGridBackground } from './DotGridBackground';
import { LuxuryHandbag } from './SocialIcons';

export const Card5ShoppingAssistant: React.FC = () => {
  return (
    <div className="relative w-full h-[270px] flex items-center justify-center p-2">
      <DotGridBackground />

      {/* Floating Top-Left Glowing Sparkle Badge with line-art rings */}
      <div className="absolute top-1 left-1 z-20 w-10 h-10 flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 rounded-full border border-emerald-500/20"></div>
        <div className="absolute w-[32px] h-[32px] rounded-full bg-emerald-500/15 border border-emerald-500/30"></div>
        <div className="relative z-10 w-7 h-7 rounded-full bg-emerald-400/90 backdrop-blur-xs border-2 border-white shadow-[0_4px_14px_rgba(16,185,129,0.35)] flex items-center justify-center">
          <Sparkles size={14} className="text-white fill-white" />
        </div>
      </div>

      {/* Main Base Card (E-Commerce Product Card) */}
      <div className="relative w-full max-w-[210px] h-[240px] bg-white rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-3.5 flex flex-col justify-between overflow-visible">
        {/* Card Header inside sheet */}
        <div className="flex items-center justify-between w-full border-b border-gray-50 pb-2">
          <span className="text-[10px] font-medium text-gray-400 tracking-tight ml-4">为您推荐</span>
          <div className="w-10 h-1.5 bg-gray-100 rounded-full"></div>
        </div>

        {/* Center Product Graphic with Handbag */}
        <div className="relative w-full flex items-center justify-center my-auto py-1">
          <LuxuryHandbag className="w-28 h-24" />

          {/* Floating Right Trend Badge */}
          <div className="absolute -right-3 bottom-2 z-10 bg-white/95 backdrop-blur-xs rounded-full py-1 px-2.5 border border-gray-100 shadow-[0_6px_16px_rgba(0,0,0,0.08)] flex items-center gap-1">
            <TrendingUp size={12} strokeWidth={2.5} className="text-emerald-500" />
            <span className="text-[8.5px] font-bold text-gray-700 tracking-tight">转化提升</span>
          </div>
        </div>

        {/* Bottom Pricing & Action Bar */}
        <div className="flex items-center justify-between w-full pt-2 border-t border-gray-50">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[10px] font-medium text-gray-500">¥</span>
            <span className="text-sm font-bold text-gray-900 tracking-tight">699</span>
          </div>

          {/* Green Shopping Cart Button */}
          <button
            type="button"
            className="w-7 h-7 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-[0_2px_8px_rgba(16,185,129,0.3)] transition-colors cursor-pointer"
          >
            <ShoppingCart size={13} strokeWidth={2.2} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};
