import React from 'react';

const StartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);


interface WelcomeCardProps {
    onStart: () => void;
}

export const WelcomeCard: React.FC<WelcomeCardProps> = ({ onStart }) => {
  return (
    <div className="mt-10 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-stone-200 text-center animate-fade-in">
      <h3 className="text-2xl font-bold text-stone-700">👋 사장님, 환영합니다!</h3>
      <p className="mt-2 text-stone-600">CafeUp는 최소 비용으로 최대 효과를 내는 카페 인테리어 개선 서비스입니다.</p>
      <ol className="mt-6 text-left inline-block space-y-3 text-stone-600">
        <li className="flex items-start">
          <span className="bg-[#8d7b72] text-white rounded-full h-6 w-6 text-sm flex items-center justify-center font-bold mr-3 shrink-0">1</span>
          <span>개선하고 싶은 공간 사진을 업로드하세요.</span>
        </li>
        <li className="flex items-start">
          <span className="bg-[#8d7b72] text-white rounded-full h-6 w-6 text-sm flex items-center justify-center font-bold mr-3 shrink-0">2</span>
          <span>원하는 인테리어 스타일과 예산을 설정하세요.</span>
        </li>
        <li className="flex items-start">
          <span className="bg-[#8d7b72] text-white rounded-full h-6 w-6 text-sm flex items-center justify-center font-bold mr-3 shrink-0">3</span>
          <span>AI가 제안하는 새로운 공간과 구매 목록을 확인하세요.</span>
        </li>
      </ol>
      <div className="mt-8">
        <button
            onClick={onStart}
            className="inline-flex items-center justify-center px-12 py-4 border border-transparent text-lg font-bold rounded-full shadow-lg text-white bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all transform hover:scale-105"
        >
            <StartIcon />
            시작하기
        </button>
      </div>
    </div>
  );
};
