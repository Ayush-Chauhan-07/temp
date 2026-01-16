import React, { useState } from 'react';
import { Settings, ArrowLeft } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import { useApp } from '../context/AppContext';
import UrlInput from './carousel/UrlInput';
import ContentPreview from './carousel/ContentPreview';
import GenerationSettings from './carousel/GenerationSettings';
import CarouselPreview from './carousel/CarouselPreview';
import BrandSettings from './BrandSettings';
import Button from './common/Button';

const STEPS = {
  INPUT: 'input',
  PREVIEW: 'preview',
  SETTINGS: 'settings',
  CAROUSEL: 'carousel',
  BRAND_SETTINGS: 'brand_settings',
};

export default function MainApp() {
  const { brand } = useBrand();
  const { userId } = useApp();
  const [currentStep, setCurrentStep] = useState(STEPS.INPUT);
  const [extractedContent, setExtractedContent] = useState(null);
  const [generationSettings, setGenerationSettings] = useState({
    templateType: 'blog_summary',
    tone: brand?.style?.default_tone || 'professional',
    slideCount: brand?.style?.default_slide_count || 7,
    contentDensity: 'medium',
  });
  const [carousel, setCarousel] = useState(null);

  const handleContentExtracted = (content) => {
    setExtractedContent(content);
    setCurrentStep(STEPS.PREVIEW);
  };

  const handleProceedToSettings = () => {
    setCurrentStep(STEPS.SETTINGS);
  };

  const handleGenerateCarousel = (carouselData) => {
    setCarousel(carouselData);
    setCurrentStep(STEPS.CAROUSEL);
  };

  const handleBack = () => {
    switch (currentStep) {
      case STEPS.PREVIEW:
        setCurrentStep(STEPS.INPUT);
        break;
      case STEPS.SETTINGS:
        setCurrentStep(STEPS.PREVIEW);
        break;
      case STEPS.CAROUSEL:
        setCurrentStep(STEPS.SETTINGS);
        break;
      case STEPS.BRAND_SETTINGS:
        setCurrentStep(STEPS.INPUT);
        break;
      default:
        break;
    }
  };

  const handleStartOver = () => {
    setExtractedContent(null);
    setCarousel(null);
    setCurrentStep(STEPS.INPUT);
  };

  const renderContent = () => {
    switch (currentStep) {
      case STEPS.INPUT:
        return (
          <UrlInput
            onContentExtracted={handleContentExtracted}
          />
        );
      case STEPS.PREVIEW:
        return (
          <ContentPreview
            content={extractedContent}
            onProceed={handleProceedToSettings}
            onBack={handleBack}
          />
        );
      case STEPS.SETTINGS:
        return (
          <GenerationSettings
            extractedContent={extractedContent}
            settings={generationSettings}
            onSettingsChange={setGenerationSettings}
            onGenerate={handleGenerateCarousel}
            onBack={handleBack}
          />
        );
      case STEPS.CAROUSEL:
        return (
          <CarouselPreview
            carousel={carousel}
            brand={brand}
            settings={generationSettings}
            onBack={handleBack}
            onStartOver={handleStartOver}
            onUpdateCarousel={setCarousel}
          />
        );
      case STEPS.BRAND_SETTINGS:
        return (
          <BrandSettings onBack={handleBack} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-adobe-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-adobe-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {currentStep !== STEPS.INPUT && currentStep !== STEPS.BRAND_SETTINGS && (
              <button
                onClick={handleBack}
                className="p-2 hover:bg-adobe-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-adobe-gray-600" />
              </button>
            )}
            <div>
              <h1 className="font-bold text-lg text-adobe-gray-900">
                RepurposeAI
              </h1>
              <p className="text-xs text-adobe-gray-500">
                Transform articles into carousels
              </p>
            </div>
          </div>
          
          {currentStep === STEPS.INPUT && (
            <button
              onClick={() => setCurrentStep(STEPS.BRAND_SETTINGS)}
              className="p-2 hover:bg-adobe-gray-100 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-adobe-gray-600" />
            </button>
          )}
        </div>

        {/* Progress indicator */}
        {currentStep !== STEPS.BRAND_SETTINGS && (
          <div className="px-4 pb-3">
            <div className="flex gap-1">
              {[STEPS.INPUT, STEPS.PREVIEW, STEPS.SETTINGS, STEPS.CAROUSEL].map((step, index) => (
                <div
                  key={step}
                  className={`
                    h-1 flex-1 rounded-full transition-all
                    ${Object.values(STEPS).indexOf(currentStep) >= index
                      ? 'bg-brand-primary'
                      : 'bg-adobe-gray-200'
                    }
                  `}
                />
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="p-4">
        {renderContent()}
      </main>
    </div>
  );
}

