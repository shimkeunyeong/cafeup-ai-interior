import React, { useState } from 'react';
import type { ShoppingItem } from '../types';
import { KOREAN_TRANSLATIONS } from '../constants';

interface ResultsScreenProps {
  beforeImage: string;
  afterImage: string;
  explanation: string;
  shoppingItems: ShoppingItem[];
  onReset: () => void;
}

const ResetIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h5M20 20v-5h-5M4 4l16 16" />
    </svg>
);


const ShoppingCart: React.FC<{ items: ShoppingItem[] }> = ({ items }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <div className="bg-gradient-to-br from-white to-stone-50 rounded-2xl p-6 md:p-8 shadow-lg border border-stone-200 mt-10 text-center">
        <p className="text-stone-600">추천할 구매 목록을 생성하지 못했습니다. 다른 예산이나 콘셉트로 다시 시도해 보세요.</p>
      </div>
    );
  }

  const handleCopy = (url: string, index: number) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000); // Reset after 2 seconds
    }, (err) => {
      console.error('Could not copy text: ', err);
      alert('URL 복사에 실패했습니다.');
    });
  };

  const totalPrice = items.reduce((sum, item) => sum + (item.price || 0), 0);
  
  const categoryOrder = ["가구", "조명", "페인트", "소품"];

  const groupedItems: { [key: string]: ShoppingItem[] } = items.reduce((acc, item) => {
      const categoryKey = item.category?.toLowerCase().trim();
      const translatedCategory = KOREAN_TRANSLATIONS.category[categoryKey] || categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
      (acc[translatedCategory] = acc[translatedCategory] || []).push(item);
      return acc;
  }, {} as { [key: string]: ShoppingItem[] });

  const predefinedCategories = ["furniture", "lighting", "paint", "props"];
  predefinedCategories.forEach(catKey => {
      const translated = KOREAN_TRANSLATIONS.category[catKey];
      if (translated && !groupedItems[translated]) {
          groupedItems[translated] = [];
      }
  });
  
  const sortedCategories = Object.keys(groupedItems).sort((a, b) => {
    const aIndex = categoryOrder.indexOf(a);
    const bIndex = categoryOrder.indexOf(b);
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });


  return (
    <div className="bg-gradient-to-br from-white to-stone-50 rounded-2xl p-6 md:p-8 shadow-lg border border-stone-200 mt-10">
      <h3 className="text-2xl font-bold text-center text-stone-700 mb-6">
        🛍️ 추천 구매 목록 (BOQ)
      </h3>
      
      <div className="space-y-6">
          {sortedCategories.map((category, catIndex) => {
              const itemsInCategory = groupedItems[category];
              if (!itemsInCategory || itemsInCategory.length === 0) return null;

              return (
                  <div key={category}>
                      <h4 className="text-lg font-bold text-[#6b5b54] border-b-2 border-stone-200 pb-2 mb-3">{category} ({itemsInCategory.length})</h4>
                      <ul className="space-y-3">
                          {itemsInCategory.map((item, itemIndex) => {
                              const uniqueIndex = catIndex * 100 + itemIndex;
                              const categoryKey = item.category?.toLowerCase().trim();
                              
                              // Use the AI-generated searchQuery if available, otherwise fallback to the old method
                              const query = item.searchQuery || [item.style, item.color, item.material, KOREAN_TRANSLATIONS.category[categoryKey] || categoryKey].filter(Boolean).join(' ');
                              
                              const price = item.price || 0;
                              const minPrice = Math.floor(price * 0.8);
                              const maxPrice = Math.ceil(price * 1.2);
                              const url = `https://search.danawa.com/dsearch.php?query=${encodeURIComponent(query)}&minPrice=${minPrice}&maxPrice=${maxPrice}`;
                              
                              return (
                                  <li key={uniqueIndex} className="flex justify-between items-center bg-stone-50/80 p-3 rounded-lg hover:bg-stone-100 transition-colors duration-200">
                                      <div className="flex-1 pr-4">
                                          <p className="font-semibold text-stone-800">{query}</p>
                                      </div>
                                      <div className="text-right flex-shrink-0 flex items-center space-x-2">
                                          <p className="font-bold text-stone-800">{new Intl.NumberFormat('ko-KR').format(item.price)}원</p>
                                          <button
                                            onClick={() => handleCopy(url, uniqueIndex)}
                                            className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200 ${
                                                copiedIndex === uniqueIndex
                                                ? 'bg-green-600 text-white'
                                                : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                                            }`}
                                          >
                                            {copiedIndex === uniqueIndex ? '복사 완료!' : 'URL 복사'}
                                          </button>
                                          <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-amber-700 hover:underline">
                                              검색하기
                                          </a>
                                      </div>
                                  </li>
                              )
                          })}
                      </ul>
                  </div>
              )
          })}
      </div>
      
      <div className="mt-8 pt-4 border-t-2 border-dashed border-stone-300 text-right">
          <p className="text-lg text-stone-600">합계</p>
          <p className="text-3xl font-bold text-[#5a4a42]">
              {new Intl.NumberFormat('ko-KR').format(totalPrice)}원
          </p>
      </div>
    </div>
  );
};

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ beforeImage, afterImage, explanation, shoppingItems, onReset }) => {
  return (
    <div className="space-y-10 animate-fade-in">
        <div className="text-center">
            <button
                onClick={onReset}
                className="inline-flex items-center px-6 py-2 border border-stone-300 text-sm font-medium rounded-full shadow-sm text-stone-700 bg-white hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8d7b72] transition-colors"
            >
                <ResetIcon />
                다시 시작하기
            </button>
        </div>
      <div>
        <h2 className="text-3xl font-bold text-center text-stone-800 border-b-2 border-stone-200 pb-4 mb-8">
          리디자인 결과
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-3">Before</h3>
            <img src={beforeImage} alt="Original interior" className="rounded-2xl shadow-xl w-full object-cover aspect-square" />
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-3">After</h3>
            <img src={afterImage} alt="Redesigned interior" className="rounded-2xl shadow-xl w-full object-cover aspect-square" />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-center text-stone-700 mb-4">디자인 컨셉 설명</h3>
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-stone-200 max-w-3xl mx-auto">
          <p className="text-base md:text-lg leading-relaxed text-center whitespace-pre-wrap">{explanation}</p>
        </div>
      </div>
      
      <ShoppingCart items={shoppingItems} />
    </div>
  );
};