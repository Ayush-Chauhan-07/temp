import React, { useState } from 'react';
import { Check, ChevronRight, ChevronLeft, Download } from 'lucide-react';
import { useBrand } from '../../context/BrandContext';
import { fetchAdobeBrandKit, isAdobeBrandKitAvailable } from '../../services/adobeBrandKit';
import Button from '../common/Button';
import ThemeSelector from './ThemeSelector';
import ColorPicker from './ColorPicker';
import FontSelector from './FontSelector';
import LogoUploader from './LogoUploader';
import StylePreview from './StylePreview';

const STEPS = [
  { id: 'theme', title: 'Theme', description: 'Choose your design style' },
  { id: 'colors', title: 'Colors', description: 'Set your brand colors' },
  { id: 'fonts', title: 'Fonts', description: 'Select typography' },
  { id: 'logo', title: 'Logo', description: 'Upload your logo' },
  { id: 'preview', title: 'Preview', description: 'Review your brand' },
];

export default function OnboardingWizard() {
  const { defaultBrand, saveBrand, importFromAdobe } = useBrand();
  const [currentStep, setCurrentStep] = useState(0);
  const [brandData, setBrandData] = useState(defaultBrand);
  const [importing, setImporting] = useState(false);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleUpdateBrand = (field, value) => {
    setBrandData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImportFromAdobe = async () => {
    setImporting(true);
    try {
      const adobeBrand = await fetchAdobeBrandKit();
      if (adobeBrand) {
        await importFromAdobe(adobeBrand);
      }
    } finally {
      setImporting(false);
    }
  };

  const handleFinish = async () => {
    await saveBrand(brandData);
  };

  const renderStep = () => {
    switch (STEPS[currentStep].id) {
      case 'theme':
        return (
          <ThemeSelector
            value={brandData.style.theme}
            onChange={(theme) => handleUpdateBrand('style', { ...brandData.style, theme })}
          />
        );
      case 'colors':
        return (
          <ColorPicker
            colors={brandData.colors}
            onChange={(colors) => handleUpdateBrand('colors', colors)}
          />
        );
      case 'fonts':
        return (
          <FontSelector
            typography={brandData.typography}
            onChange={(typography) => handleUpdateBrand('typography', typography)}
          />
        );
      case 'logo':
        return (
          <LogoUploader
            logo={brandData.logo}
            onChange={(logo) => handleUpdateBrand('logo', logo)}
          />
        );
      case 'preview':
        return (
          <StylePreview brand={brandData} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-adobe-gray-50 to-adobe-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-adobe-gray-900 mb-2">
            Welcome to RepurposeAI
          </h1>
          <p className="text-adobe-gray-600">
            Let's set up your brand to create stunning carousels
          </p>
        </div>

        {/* Import from Adobe option */}
        {currentStep === 0 && isAdobeBrandKitAvailable() && (
          <div className="mb-6 animate-slide-up">
            <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-adobe-gray-900">
                    Import from Adobe Brand Kit
                  </h3>
                  <p className="text-sm text-adobe-gray-600">
                    Quickly set up using your existing brand assets
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={handleImportFromAdobe}
                  loading={importing}
                >
                  <Download className="w-4 h-4" />
                  Import
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Progress steps */}
        <div className="flex items-center justify-between mb-8">
          {STEPS.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    font-semibold text-sm transition-all duration-300
                    ${index < currentStep
                      ? 'bg-green-500 text-white'
                      : index === currentStep
                        ? 'bg-brand-primary text-white'
                        : 'bg-adobe-gray-200 text-adobe-gray-500'
                    }
                  `}
                >
                  {index < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className={`
                  text-xs mt-2 font-medium
                  ${index <= currentStep ? 'text-adobe-gray-900' : 'text-adobe-gray-400'}
                `}>
                  {step.title}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`
                    flex-1 h-1 mx-2 rounded-full transition-all duration-300
                    ${index < currentStep ? 'bg-green-500' : 'bg-adobe-gray-200'}
                  `}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step content */}
        <div className="bg-white rounded-2xl shadow-lg border border-adobe-gray-200 p-6 animate-slide-up">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-adobe-gray-900">
              {STEPS[currentStep].title}
            </h2>
            <p className="text-adobe-gray-500">
              {STEPS[currentStep].description}
            </p>
          </div>

          <div className="min-h-[300px]">
            {renderStep()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-adobe-gray-100">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>

            {currentStep === STEPS.length - 1 ? (
              <Button onClick={handleFinish}>
                Finish Setup
                <Check className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleNext}>
                Continue
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

