import React, { useRef } from 'react';
import type { InteriorConcept } from '../types';
import { CONCEPT_OPTIONS } from '../constants';
import { Header } from '../components/Header';

interface ConfigScreenProps {
  concept: InteriorConcept;
  setConcept: (concept: InteriorConcept) => void;
  budget: number;
  setBudget: (budget: number) => void;
  onImageUpload: (file: File) => void;
  onGenerate: () => void;
  isLoading: boolean;
  imageUploaded: boolean;
  error: string | null;
}

const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const GenerateIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

export const ConfigScreen: React.FC<ConfigScreenProps> = ({ concept, setConcept, budget, setBudget, onImageUpload, onGenerate, isLoading, imageUploaded, error }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  return (
    <div className="animate-fade-in">
        <Header />
         {error && (
          <div className="mb-6 text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 md:p-8 space-y-8 border border-stone-200">
        <div className="text-center">
            <h2 className="text-2xl font-bold text-stone-700">1. 공간 이미지 업로드</h2>
            <p className="text-stone-500 mt-1">카페 또는 인테리어 사진을 선택해주세요.</p>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg" className="hidden" />
            <button
            onClick={handleUploadClick}
            className="mt-4 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-[#8d7b72] hover:bg-[#7a6a61] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8d7b72] transition-transform transform hover:scale-105"
            >
            <UploadIcon />
            { imageUploaded ? '이미지 변경' : '이미지 선택' }
            </button>
        </div>

        <div className="text-center">
            <h2 className="text-2xl font-bold text-stone-700">2. 인테리어 콘셉트 선택</h2>
            <p className="text-stone-500 mt-1">원하는 스타일을 선택하세요.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
            {CONCEPT_OPTIONS.map((opt) => (
                <button
                key={opt}
                onClick={() => setConcept(opt)}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                    concept === opt
                    ? 'bg-[#5a4a42] text-white shadow-md'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
                >
                {opt}
                </button>
            ))}
            </div>
        </div>

        <div className="text-center">
            <h2 className="text-2xl font-bold text-stone-700">3. 예산 설정</h2>
            <p className="text-stone-500 mt-1">리디자인에 사용할 총 예산을 선택하세요.</p>
            <div className="mt-4 px-2 md:px-8">
                <input 
                    type="range"
                    min="400000"
                    max="5000000"
                    step="50000"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-amber-700"
                    aria-label="Budget slider"
                />
                <div className="mt-3 text-xl font-bold text-[#5a4a42]">
                    총 예산: {new Intl.NumberFormat('ko-KR').format(budget)}원
                </div>
                <div className="w-full flex justify-between text-xs text-stone-500 px-1 mt-1">
                    <span>40만원</span>
                    <span>250만원</span>
                    <span>500만원</span>
                </div>
            </div>
        </div>
        
        <div className="text-center pt-4">
            <button
                onClick={onGenerate}
                disabled={isLoading || !imageUploaded}
                className="w-full md:w-auto inline-flex items-center justify-center px-12 py-4 border border-transparent text-lg font-bold rounded-full shadow-lg text-white bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all transform hover:scale-105 disabled:scale-100"
            >
                <GenerateIcon />
                {isLoading ? '생성 중...' : '디자인 생성하기'}
            </button>
            {!imageUploaded && <p className="text-sm text-stone-400 mt-3">디자인을 생성하려면 먼저 이미지를 업로드해야 합니다.</p>}
        </div>
        </div>
    </div>
  );
};