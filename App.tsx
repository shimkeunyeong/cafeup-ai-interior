import React, { useState, useCallback } from 'react';
import type { InteriorConcept, ShoppingItem, Screen } from './types';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { ConfigScreen } from './screens/ConfigScreen';
import { LoadingScreen } from './screens/LoadingScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { editImage, extractItemsFromImage, generateExplanation } from './services/geminiService';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [concept, setConcept] = useState<InteriorConcept>('Nordic');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [budget, setBudget] = useState<number>(1500000); // Default budget 1.5M KRW
  const [beforeImageUrl, setBeforeImageUrl] = useState<string | null>(null);
  const [afterImageUrl, setAfterImageUrl] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string>('');
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    setBeforeImageUrl(URL.createObjectURL(file));
    setAfterImageUrl(null);
    setExplanation('');
    setShoppingItems([]);
    setError(null);
  };
  
  const handleStart = () => {
    setCurrentScreen('config');
  };

  const handleReset = () => {
    setCurrentScreen('welcome');
    setImageFile(null);
    setBeforeImageUrl(null);
    setAfterImageUrl(null);
    setExplanation('');
    setShoppingItems([]);
    setError(null);
    setIsLoading(false);
    setLoadingStep('');
  };

  const handleGenerate = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setCurrentScreen('loading');

    try {
      setLoadingStep('새로운 디자인을 생성하고 있습니다...');
      const { base64: afterImageBase64, mimeType } = await editImage(imageFile, concept, budget);
      const newAfterImageUrl = `data:${mimeType};base64,${afterImageBase64}`;
      setAfterImageUrl(newAfterImageUrl);

      setLoadingStep('디자인 설명을 작성하고 있습니다...');
      const newExplanation = await generateExplanation(imageFile, concept, budget);
      setExplanation(newExplanation);

      setLoadingStep('구매 목록 (BOQ)을 생성하고 있습니다...');
      const items = await extractItemsFromImage(afterImageBase64, mimeType, concept, budget);
      setShoppingItems(items);
      
      setCurrentScreen('results');

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAfterImageUrl(null);
      setCurrentScreen('config'); // Go back to config screen on error
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  }, [imageFile, concept, budget]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'config':
        return (
          <ConfigScreen
            concept={concept}
            setConcept={setConcept}
            budget={budget}
            setBudget={setBudget}
            onImageUpload={handleImageUpload}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            imageUploaded={!!imageFile}
            error={error}
          />
        );
      case 'loading':
        return <LoadingScreen step={loadingStep} />;
      case 'results':
        return (
          <ResultsScreen
            beforeImage={beforeImageUrl!}
            afterImage={afterImageUrl!}
            explanation={explanation}
            shoppingItems={shoppingItems}
            onReset={handleReset}
          />
        );
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#fdfbfb] to-[#f8f6f3] min-h-screen text-[#6b5b54]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {renderScreen()}
      </main>
      <footer className="text-center py-6 text-sm text-gray-500">
        © 2025 CafeUp | AI Interior Design Assistant
      </footer>
    </div>
  );
};

export default App;