import React from 'react';
import { DotGridBackground } from './DotGridBackground';

export const Card6CustomerService: React.FC = () => {
  return (
    <div className="relative w-full h-[270px] flex items-center justify-center p-2">
      <DotGridBackground />

      {/* Main Base Card / Sheet */}
      <div className="relative w-full max-w-[210px] h-[240px] bg-white rounded-2xl border border-gray-100/90 shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-3.5 flex flex-col justify-between overflow-visible">
        {/* Top Header inside sheet */}
        <div className="flex items-center justify-between w-full pb-2">
          <div className="flex items-center gap-2">
            {/* Green Customer Service Headset Avatar */}
            <div className="w-6 h-6 rounded-full bg-emerald-50/80 border border-emerald-100/70 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 24 24" fill="none">
                {/* Headband */}
                <path
                  d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Left Ear Cushion */}
                <rect x="3" y="11" width="3" height="6" rx="1.5" fill="currentColor" />
                {/* Right Ear Cushion */}
                <rect x="18" y="11" width="3" height="6" rx="1.5" fill="currentColor" />
                {/* Microphone boom */}
                <path
                  d="M19 15C19 18 16 19.5 13.5 19.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="12.5" cy="19.5" r="1.2" fill="currentColor" />
              </svg>
            </div>

            {/* Skeleton lines */}
            <div className="flex flex-col space-y-1">
              <div className="w-14 h-1.5 bg-gray-200/80 rounded-full"></div>
              <div className="w-9 h-1.5 bg-gray-100/80 rounded-full"></div>
            </div>
          </div>

          {/* Three dots menu */}
          <div className="flex items-center gap-0.5">
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
          </div>
        </div>

        {/* Top Context Section: Customer Inquiry Card */}
        <div className="w-full bg-gray-50/60 rounded-xl border border-gray-100/80 p-2 flex items-center gap-2">
          {/* User avatar */}
          <div className="w-6 h-6 rounded-full bg-gray-200/90 flex items-center justify-center text-gray-400 shrink-0">
            <svg className="w-3.5 h-3.5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          {/* Skeleton inquiry lines */}
          <div className="flex flex-col space-y-1 flex-1">
            <div className="w-11 h-1.5 bg-gray-200/70 rounded-full"></div>
            <div className="w-7 h-1.5 bg-gray-100/70 rounded-full"></div>
          </div>
        </div>

        {/* Floating Middle Process Stages Capsule */}
        <div className="relative z-20 w-[114%] -ml-[7%] my-auto bg-white/95 backdrop-blur-xs rounded-full border border-gray-100/90 shadow-[0_10px_28px_rgba(0,0,0,0.07)] py-2.5 px-3">
          <div className="flex items-center justify-between relative">
            {/* Left: Sad / Negative Feedback Icon */}
            <div className="w-8 h-8 rounded-full bg-red-50/70 border border-red-100/80 flex items-center justify-center shrink-0">
              <div className="w-6 h-6 rounded-full bg-[#F87171] flex items-center justify-center shadow-xs">
                {/* Sad Face Vector */}
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none">
                  {/* Left Eye */}
                  <circle cx="8" cy="9.5" r="1.5" fill="currentColor" />
                  {/* Right Eye */}
                  <circle cx="16" cy="9.5" r="1.5" fill="currentColor" />
                  {/* Frown Mouth */}
                  <path
                    d="M7.5 17C9 14.5 15 14.5 16.5 17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Left Dotted Connector */}
            <div className="flex-1 border-t-2 border-dotted border-emerald-300 mx-1.5"></div>

            {/* Center Focus: AI Robot Service Agent with Headset */}
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              {/* Outermost halo ring */}
              <div className="absolute inset-0 rounded-full border border-emerald-500/20 bg-emerald-500/8 pointer-events-none"></div>

              {/* Middle soft halo & stroke ring */}
              <div className="absolute w-[38px] h-[38px] rounded-full border border-emerald-500/35 bg-emerald-50/50 pointer-events-none"></div>

              {/* Inner Base with AI Headset Robot */}
              <div className="relative z-10 w-7 h-7 rounded-full bg-white shadow-xs flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 28 28" fill="none">
                  {/* Robot Head Capsule */}
                  <rect x="6.5" y="8.5" width="15" height="11" rx="4.5" fill="#10B981" />
                  {/* Robot Eye Dots */}
                  <circle cx="11" cy="14" r="1.5" fill="#FFFFFF" />
                  <circle cx="17" cy="14" r="1.5" fill="#FFFFFF" />
                  {/* Headset Band Arched Over Top */}
                  <path
                    d="M4.5 14C4.5 9 8 5 14 5C20 5 23.5 9 23.5 14"
                    stroke="#10B981"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Left Ear Cushion */}
                  <rect x="3" y="12" width="2.5" height="5" rx="1.2" fill="#10B981" />
                  {/* Right Ear Cushion */}
                  <rect x="22.5" y="12" width="2.5" height="5" rx="1.2" fill="#10B981" />
                  {/* Microphone boom */}
                  <path
                    d="M23.5 15.5C23.5 19 20 22 16 22"
                    stroke="#10B981"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="15" cy="22" r="1.2" fill="#10B981" />
                </svg>
              </div>
            </div>

            {/* Right Dotted Connector */}
            <div className="flex-1 border-t-2 border-dotted border-emerald-300 mx-1.5"></div>

            {/* Right: AI Sparkle Chat Bubble Icon matching reference image */}
            <div className="relative w-9 h-9 rounded-full bg-white border border-gray-100/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-center shrink-0">
              {/* Inner soft mint ring halo */}
              <div className="w-7 h-7 rounded-full bg-[#EBFBF1] flex items-center justify-center">
                {/* Emerald Chat Bubble with 4-Point Sparkle Star */}
                <svg className="w-5 h-5" viewBox="0 0 26 26" fill="none">
                  {/* Smooth Speech Bubble Body with Integrated Tail */}
                  <path
                    d="M13.5 3.5C7.98 3.5 3.5 7.75 3.5 13C3.5 15.36 4.46 17.5 6.07 19.11L4.82 22.38C4.59 22.98 5.17 23.54 5.76 23.27L9.75 21.46C10.94 22.02 12.18 22.35 13.5 22.35C19.02 22.35 23.5 18.1 23.5 12.85C23.5 7.6 19.02 3.5 13.5 3.5Z"
                    fill="#10B981"
                  />
                  {/* Pure White 4-Point Sparkle (✦) */}
                  <path
                    d="M13.5 6.8C13.5 10.2 15.6 12.4 18.8 12.85C15.6 13.3 13.5 15.5 13.5 18.9C13.5 15.5 11.4 13.3 8.2 12.85C11.4 12.4 13.5 10.2 13.5 6.8Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: AI Response & Typing Indicator */}
        <div className="flex items-center gap-2 w-full pt-1">
          {/* Left: Typing dots bubble */}
          <div className="bg-[#E8F8F0] border border-emerald-100/80 rounded-2xl rounded-bl-xs px-2.5 py-1.5 flex items-center gap-1 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          </div>

          {/* Right: Skeleton message bubble */}
          <div className="flex-1 bg-[#F0FDF4] border border-emerald-100/60 rounded-xl px-2.5 py-2 flex flex-col justify-center space-y-1">
            <div className="w-12 h-1.5 bg-emerald-200/70 rounded-full"></div>
            <div className="w-8 h-1.5 bg-emerald-100/70 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

