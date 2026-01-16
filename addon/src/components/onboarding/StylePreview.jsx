import React from 'react';
import { Check, Palette, Type, Image, Sparkles } from 'lucide-react';
import SlidePreview from '../carousel/SlidePreview';

// Sample slides for preview
const SAMPLE_SLIDES = [
  {
    id: 1,
    type: 'title',
    headline: '5 Strategies That Drive Growth',
    subheadline: 'Transform your business with proven tactics',
  },
  {
    id: 2,
    type: 'content',
    headline: 'Start With Why',
    body: 'Understanding your core purpose is the foundation of every successful strategy.',
    icon: 'lightbulb',
  },
  {
    id: 3,
    type: 'stats',
    stat_value: '73%',
    stat_label: 'of top performers use data-driven decisions',
  },
];

export default function StylePreview({ brand }) {
  const { colors, typography, logo, style } = brand;
  const [activeSlide, setActiveSlide] = React.useState(0);

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Theme */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-adobe-gray-50 border border-adobe-gray-200">
          <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-adobe-gray-500">Theme</p>
            <p className="font-semibold text-adobe-gray-900 capitalize text-sm truncate">{style.theme}</p>
          </div>
          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
        </div>

        {/* Colors */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-adobe-gray-50 border border-adobe-gray-200">
          <div className="flex gap-0.5">
            <div className="w-5 h-5 rounded-md" style={{ backgroundColor: colors.primary }} />
            <div className="w-5 h-5 rounded-md" style={{ backgroundColor: colors.accent }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-adobe-gray-500">Colors</p>
            <p className="font-semibold text-adobe-gray-900 text-sm">3 set</p>
          </div>
          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
        </div>

        {/* Typography */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-adobe-gray-50 border border-adobe-gray-200">
          <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
            <Type className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-adobe-gray-500">Fonts</p>
            <p className="font-semibold text-adobe-gray-900 text-sm truncate">{typography.heading_font}</p>
          </div>
          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-adobe-gray-50 border border-adobe-gray-200">
          <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
            <Image className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-adobe-gray-500">Logo</p>
            <p className="font-semibold text-adobe-gray-900 text-sm">
              {logo.url ? 'Added' : 'Optional'}
            </p>
          </div>
          {logo.url ? (
            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
          ) : (
            <span className="text-xs text-adobe-gray-400">—</span>
          )}
        </div>
      </div>

      {/* Live slide preview */}
      <div>
        <h3 className="text-sm font-medium text-adobe-gray-700 mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-primary" />
          Live Preview
        </h3>
        
        <div className="relative aspect-square max-w-xs mx-auto rounded-xl overflow-hidden shadow-xl border border-adobe-gray-200">
          <SlidePreview 
            slide={SAMPLE_SLIDES[activeSlide]} 
            brand={brand}
            slideIndex={activeSlide}
          />
        </div>

        {/* Slide selector */}
        <div className="flex justify-center gap-2 mt-4">
          {SAMPLE_SLIDES.map((slide, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`
                w-16 h-16 rounded-lg overflow-hidden border-2 transition-all
                ${index === activeSlide
                  ? 'border-brand-primary ring-2 ring-brand-primary/20 scale-105'
                  : 'border-adobe-gray-200 hover:border-adobe-gray-300'
                }
              `}
            >
              <div 
                className="w-full h-full flex flex-col items-center justify-center text-white text-xs"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
                }}
              >
                <span className="font-bold">{index + 1}</span>
                <span className="text-[8px] opacity-75 capitalize">{slide.type}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-adobe-gray-500 text-center">
        Your carousels will look like this. You can edit settings anytime.
      </p>
    </div>
  );
}
