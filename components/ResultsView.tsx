import React from 'react';
import type { ShoppingItem } from '../types';
import { KOREAN_TRANSLATIONS } from '../constants';

interface ResultsViewProps {
  beforeImage: string;
  afterImage: string;
  explanation: string;
  shoppingItems: ShoppingItem[];
}

const ShoppingCart: React.FC<{ items: ShoppingItem[] }> = ({ items }) => {
  if (items.length === 0) {
    return (
      <div className="bg-gradient-to-br from-white to-stone-50 rounded-2xl p-6 md:p-8 shadow-lg border border-stone-200 mt-10 text-center">
        <p className="text-stone-600">추천할 구매 목록을 생성하지 못했습니다. 다른 예산이나 콘셉트로 다시 시도해 보세요.</p>
      </div>
    );
  }

  const totalPrice = items.reduce((sum, item) => sum + (item.price || 0), 0);
  
  const categoryOrder = ["가구", "조명", "페인트", "소품"];

  const groupedItems: { [key: string]: ShoppingItem[] } = items.reduce((acc, item) => {
      const categoryKey = item.category?.toLowerCase().trim();
      const translatedCategory = KOREAN_TRANSLATIONS.category[categoryKey] || categoryKey.charAt(0).toUpperCase() + categoryKey.slice(1);
      (acc[translatedCategory] = acc[translatedCategory] || []).push(item);
      return acc;
  }, {} as { [key: string]: ShoppingItem[] });

  // Add Korean category keys that might be missing if no items found
  if (KOREAN_TRANSLATIONS.category["furniture"] && !groupedItems[KOREAN_TRANSLATIONS.category["furniture"]]) groupedItems["가구"] = [];
  if (KOREAN_TRANSLATIONS.category["lighting"] && !groupedItems[KOREAN_TRANSLATIONS.category["lighting"]]) groupedItems["조명"] = [];
  if (KOREAN_TRANSLATIONS.category["paint"] && !groupedItems[KOREAN_TRANSLATIONS.category["paint"]]) groupedItems["페인트"] = [];
  if (KOREAN_TRANSLATIONS.category["props"] && !groupedItems[KOREAN_TRANSLATIONS.category["props"]]) groupedItems["소품"] = [];
  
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
          {sortedCategories.map((category) => {
              const itemsInCategory = groupedItems[category];
              if (!itemsInCategory || itemsInCategory.length === 0) return null;

              return (
                  <div key={category}>
                      <h4 className="text-lg font-bold text-[#6b5b54] border-b-2 border-stone-200 pb-2 mb-3">{category} ({itemsInCategory.length})</h4>
                      <ul className="space-y-3">
                          {itemsInCategory.map((item, index) => {
                              const categoryKey = item.category?.toLowerCase().trim();
                              const query = [item.style, item.color, item.material, KOREAN_TRANSLATIONS.category[categoryKey] || categoryKey].filter(Boolean).join(' ');
                              const url = `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(query)}`;
                              return (
                                  <li key={`${category}-${index}`} className="flex justify-between items-center bg-stone-50/80 p-3 rounded-lg hover:bg-stone-100 transition-colors duration-200">
                                      <div className="flex-1 pr-4">
                                          <p className="font-semibold text-stone-800">{query}</p>
                                      </div>
                                      <div className="text-right flex-shrink-0">
                                          <p className="font-bold text-stone-800">{new Intl.NumberFormat('ko-KR').format(item.price)}원</p>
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

export const ResultsView: React.FC<ResultsViewProps> = ({ beforeImage, afterImage, explanation, shoppingItems }) => {
  return (
    <div className="mt-10 space-y-10 animate-fade-in">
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
