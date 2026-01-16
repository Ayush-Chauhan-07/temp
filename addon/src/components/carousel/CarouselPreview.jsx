import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Edit2, RefreshCw, Download, Image, Eye, EyeOff, Palette, Layers } from 'lucide-react';
import Button from '../common/Button';
import SlideEditor from './SlideEditor';
import ImageSelector from './ImageSelector';
import CanvasPPTPreview from './CanvasPPTPreview';
import { useApp } from '../../context/AppContext';

export default function CarouselPreview({ carousel, brand, settings, onBack, onStartOver, onUpdateCarousel }) {
  const { showNotification } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [editingSlide, setEditingSlide] = useState(null);
  const [showImageSelector, setShowImageSelector] = useState(false);
  const [customImages, setCustomImages] = useState({});
  const [viewMode, setViewMode] = useState('canvas'); // 'canvas' or 'edit'

  if (!carousel || !carousel.slides) return null;

  const { slides } = carousel;

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  const handleEditSlide = (index) => {
    setEditingSlide(index);
  };

  const handleSaveSlide = (index, updatedSlide) => {
    const newSlides = [...slides];
    newSlides[index] = updatedSlide;
    onUpdateCarousel({ ...carousel, slides: newSlides });
    setEditingSlide(null);
  };

  const handleImageSelect = (imageUrl) => {
    setCustomImages(prev => ({
      ...prev,
      [currentSlide]: imageUrl
    }));
    
    if (imageUrl) {
      const newSlides = [...slides];
      newSlides[currentSlide] = { ...newSlides[currentSlide], custom_image: imageUrl };
      onUpdateCarousel({ ...carousel, slides: newSlides });
    }
  };

  if (editingSlide !== null) {
    return (
      <SlideEditor
        slide={slides[editingSlide]}
        slideIndex={editingSlide}
        brand={brand}
        tone={settings.tone}
        onSave={(updatedSlide) => handleSaveSlide(editingSlide, updatedSlide)}
        onCancel={() => setEditingSlide(null)}
      />
    );
  }

  // Canvas View - Main PPT Preview
  if (viewMode === 'canvas') {
    return (
      <div className="space-y-4 animate-fade-in">
        {/* Mode toggle */}
        <div className="flex items-center justify-between bg-white rounded-xl p-2 shadow-sm border border-adobe-gray-200">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('canvas')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'canvas' 
                  ? 'bg-brand-primary text-white' 
                  : 'text-adobe-gray-500 hover:bg-adobe-gray-100'
              }`}
            >
              <Layers className="w-4 h-4 inline mr-1.5" />
              Presentation
            </button>
            <button
              onClick={() => setViewMode('edit')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'edit' 
                  ? 'bg-brand-primary text-white' 
                  : 'text-adobe-gray-500 hover:bg-adobe-gray-100'
              }`}
            >
              <Edit2 className="w-4 h-4 inline mr-1.5" />
              Edit Mode
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-adobe-gray-500">
            <span>{slides.length} slides</span>
          </div>
        </div>

        {/* Canvas Preview Component */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6">
          <CanvasPPTPreview
            slides={slides}
            brand={brand}
            onUpdateSlide={(index, updatedSlide) => handleSaveSlide(index, updatedSlide)}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onBack} className="flex-1">
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </Button>
          <Button variant="ghost" onClick={onStartOver} className="flex-1">
            Start Over
          </Button>
        </div>
      </div>
    );
  }

  // Edit View - Original slide preview with editing capabilities
  return (
    <div className="space-y-4 animate-fade-in">
      {/* Controls bar */}
      <div className="flex items-center justify-between bg-white rounded-xl p-2 shadow-sm border border-adobe-gray-200">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('canvas')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'canvas' 
                ? 'bg-brand-primary text-white' 
                : 'text-adobe-gray-500 hover:bg-adobe-gray-100'
            }`}
          >
            <Layers className="w-4 h-4 inline mr-1.5" />
            Presentation
          </button>
          <button
            onClick={() => setViewMode('edit')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'edit' 
                ? 'bg-brand-primary text-white' 
                : 'text-adobe-gray-500 hover:bg-adobe-gray-100'
            }`}
          >
            <Edit2 className="w-4 h-4 inline mr-1.5" />
            Edit Mode
          </button>
        </div>
        
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowImageSelector(true)}
            className="p-2 rounded-lg text-adobe-gray-500 hover:bg-adobe-gray-100 transition-colors"
            title="Change slide image"
          >
            <Image className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleEditSlide(currentSlide)}
            className="p-2 rounded-lg text-adobe-gray-500 hover:bg-adobe-gray-100 transition-colors"
            title="Edit slide"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Slide Editor Preview */}
      <div className="bg-white rounded-2xl border border-adobe-gray-200 overflow-hidden">
        <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
          {/* Editable Content Cards */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
              <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Type</label>
              <p className="text-lg font-semibold text-slate-800 capitalize">{slides[currentSlide]?.type}</p>
            </div>
            
            {slides[currentSlide]?.headline && (
              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Headline</label>
                <p className="text-lg font-semibold text-slate-800">{slides[currentSlide].headline}</p>
              </div>
            )}
            
            {slides[currentSlide]?.body && (
              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Body</label>
                <p className="text-slate-700">{slides[currentSlide].body}</p>
              </div>
            )}
            
            {slides[currentSlide]?.items && slides[currentSlide].items.length > 0 && (
              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">Items</label>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  {slides[currentSlide].items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {slides[currentSlide]?.tips && slides[currentSlide].tips.length > 0 && (
              <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">Tips</label>
                <ul className="space-y-2">
                  {slides[currentSlide].tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-brand-primary text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                      <span className="text-slate-700">{typeof tip === 'object' ? tip.description || tip.title : tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <button
            onClick={() => handleEditSlide(currentSlide)}
            className="mt-4 w-full py-3 bg-brand-primary text-white rounded-xl font-medium hover:bg-brand-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Edit This Slide
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevSlide}
          className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-adobe-gray-700" />
        </button>
        
        <div className="flex gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-brand-primary'
                  : 'w-1.5 bg-adobe-gray-300 hover:bg-adobe-gray-400'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={handleNextSlide}
          className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <ChevronRight className="w-5 h-5 text-adobe-gray-700" />
        </button>
      </div>

      {/* Slide info */}
      <div className="text-center">
        <p className="text-sm text-adobe-gray-600">
          <span className="font-semibold">Slide {currentSlide + 1}</span> of {slides.length}
          <span className="mx-2 text-adobe-gray-300">•</span>
          <span className="capitalize text-brand-primary">{slides[currentSlide]?.type}</span>
        </p>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 overflow-x-auto pb-2 px-1 -mx-1">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl border-2 transition-all ${
              index === currentSlide
                ? 'border-brand-primary bg-brand-primary/10'
                : 'border-adobe-gray-200 hover:border-adobe-gray-300'
            }`}
          >
            <span className="text-sm font-medium">{index + 1}. {slide.type}</span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <RefreshCw className="w-4 h-4" />
          Regenerate
        </Button>
        <Button variant="ghost" onClick={onStartOver} className="flex-1">
          Start Over
        </Button>
      </div>

      {/* Image Selector Modal */}
      {showImageSelector && (
        <ImageSelector
          slideIndex={currentSlide}
          currentImage={customImages[currentSlide] || slides[currentSlide]?.custom_image}
          onImageSelect={handleImageSelect}
          onClose={() => setShowImageSelector(false)}
        />
      )}
    </div>
  );
}
