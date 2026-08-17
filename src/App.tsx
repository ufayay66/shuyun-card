import React from 'react';
import { Card1MarketInsights } from './components/Card1MarketInsights';
import { Card2ContentMarketing } from './components/Card2ContentMarketing';
import { Card3CampaignStrategy } from './components/Card3CampaignStrategy';
import { Card4MemberOperations } from './components/Card4MemberOperations';
import { Card5ShoppingAssistant } from './components/Card5ShoppingAssistant';
import { Card6CustomerService } from './components/Card6CustomerService';

interface FeatureCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, subtitle, children }) => {
  return (
    <div className="group relative bg-white rounded-[24px] border border-gray-100 shadow-[0_2px_16px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col items-center pt-7 pb-5 px-3 w-full max-w-[260px] min-h-[410px]">
      {/* Header section */}
      <div className="flex flex-col items-center text-center mb-5 px-1 w-full">
        <h3 className="text-[17px] font-bold text-gray-900 tracking-tight mb-1.5">
          {title}
        </h3>
        <p className="text-[11.5px] text-gray-400 font-normal tracking-tight leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Visual Mockup Graphic Area */}
      <div className="w-full flex-1 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#FAFAFA] flex items-center justify-center p-4 sm:p-6 lg:p-10 font-sans antialiased text-gray-900 select-none">
      <div className="w-full max-w-[1560px] mx-auto">
        {/* 6 Cards Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 justify-items-center">
          {/* Card 1 */}
          <FeatureCard
            title="AI + 市场洞察"
            subtitle="看清人群偏好与竞品动向"
          >
            <Card1MarketInsights />
          </FeatureCard>

          {/* Card 2 */}
          <FeatureCard
            title="AI + 内容营销"
            subtitle="向全渠道素材按平台调性出齐"
          >
            <Card2ContentMarketing />
          </FeatureCard>

          {/* Card 3 */}
          <FeatureCard
            title="AI + 活动策略"
            subtitle="大促蓄水到收割一盘棋"
          >
            <Card3CampaignStrategy />
          </FeatureCard>

          {/* Card 4 */}
          <FeatureCard
            title="AI + 会员运营"
            subtitle="高价值人群分层挽回、拉动复购"
          >
            <Card4MemberOperations />
          </FeatureCard>

          {/* Card 5 */}
          <FeatureCard
            title="AI + 导购服务"
            subtitle="咨询自动接住，跟进有话术"
          >
            <Card5ShoppingAssistant />
          </FeatureCard>

          {/* Card 6 */}
          <FeatureCard
            title="AI + 客户服务"
            subtitle="差评有根因，商机不漏接"
          >
            <Card6CustomerService />
          </FeatureCard>
        </div>
      </div>
    </main>
  );
}
