import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-10">
      <h1 className="text-5xl font-bold text-[#5a4a42] tracking-tight">
        CafeUp
      </h1>
      <p className="mt-3 text-lg text-[#6b5b54]">
        당신의 카페를 위한 스마트한 인테리어 파트너
      </p>
    </header>
  );
};