import React from 'react';
import { Bold, Italic, Underline, AlignLeft, Link2, Plus } from 'lucide-react';
import { DotGridBackground } from './DotGridBackground';
import { WeChatIcon, DouyinIcon, ShipinhaoIcon, XiaohongshuIcon } from './SocialIcons';

export const Card2ContentMarketing: React.FC = () => {
  return (
    <div className="relative w-full h-[270px] flex items-center justify-center p-2">
      <DotGridBackground />

      {/* Main Base Card / Editor Sheet */}
      <div className="relative w-full max-w-[210px] h-[240px] bg-white rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-3.5 flex flex-col justify-between overflow-visible">
        {/* Editor Top Bar */}
        <div>
          {/* AI Badge */}
          <div className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] font-bold tracking-tight border border-emerald-200/50 mb-2">
            AI
          </div>

          {/* Formatting Tools */}
          <div className="flex items-center gap-2 text-[10px] text-gray-400 border-b border-gray-100 pb-2 mb-2.5 select-none">
            <Bold size={11} strokeWidth={2.5} className="text-gray-400 hover:text-gray-600" />
            <Italic size={11} strokeWidth={2.5} className="text-gray-400 hover:text-gray-600" />
            <Underline size={11} strokeWidth={2.5} className="text-gray-400 hover:text-gray-600" />
            <AlignLeft size={11} strokeWidth={2.5} className="text-gray-400 hover:text-gray-600" />
            <Link2 size={11} strokeWidth={2.5} className="text-gray-400 hover:text-gray-600" />
          </div>

          {/* Document Content Skeleton */}
          <div className="space-y-1.5 mb-2.5">
            <div className="h-1.5 bg-gray-100 rounded-full w-full"></div>
            <div className="h-1.5 bg-gray-100 rounded-full w-3/4"></div>
          </div>

          {/* Image Thumbnail Placeholder */}
          <div className="w-full h-16 rounded-lg bg-emerald-50/50 border border-emerald-100/50 flex items-center justify-center relative overflow-hidden">
            <svg className="w-10 h-10 text-emerald-200" viewBox="0 0 40 30" fill="none">
              <circle cx="28" cy="8" r="3" fill="currentColor" opacity="0.6" />
              <path d="M4 26L14 14L22 22L28 17L36 26H4Z" fill="currentColor" opacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Floating Right Analytics Widget (Bar Chart) */}
        <div className="absolute right-[-10px] top-[100px] z-10 bg-white rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] border border-gray-100 p-2.5 flex items-end gap-1.5">
          <div className="w-1.5 h-3 bg-slate-900 rounded-xs"></div>
          <div className="w-1.5 h-4.5 bg-slate-900 rounded-xs"></div>
          <div className="w-1.5 h-6 bg-slate-900 rounded-xs"></div>
          <div className="w-1.5 h-7.5 bg-slate-900 rounded-xs"></div>
          <div className="w-1.5 h-9 bg-slate-900 rounded-xs"></div>
        </div>

        {/* Floating Bottom Social Channels Capsule */}
        <div className="relative z-20 w-[108%] -ml-[4%] -mb-2 bg-white/95 backdrop-blur-xs rounded-full py-1.5 px-2 border border-gray-100 shadow-[0_8px_20px_rgba(0,0,0,0.08)] flex items-center justify-between">
          <WeChatIcon className="w-5 h-5 shrink-0" />
          <DouyinIcon className="w-5 h-5 shrink-0" />
          <ShipinhaoIcon className="w-5 h-5 shrink-0" />
          <XiaohongshuIcon className="w-5 h-5 shrink-0" />
          <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 shrink-0">
            <Plus size={11} strokeWidth={2.5} />
          </div>
        </div>
      </div>
    </div>
  );
};
