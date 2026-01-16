import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useBrand } from '../../context/BrandContext';
import { useApp } from '../../context/AppContext';
import { renderAllSlides } from './CanvasSlideRenderer';
import { createCarousel, createSingleSlide } from '../../services/documentApi';

// Transition types
const TRANSITIONS = {
  none: { name: 'None', duration: 0 },
  fade: { name: 'Fade', duration: 400 },
  slide: { name: 'Slide', duration: 500 },
  zoom: { name: 'Zoom', duration: 400 },
  flip: { name: 'Flip', duration: 600 },
  blur: { name: 'Blur', duration: 400 },
};

const CanvasPPTPreview = ({ slides, onUpdateSlide, brand: propBrand }) => {
  const { brand: contextBrand } = useBrand();
  const { canUseDocumentApi, isAdobeExpress, showNotification } = useApp();
  const brand = propBrand || contextBrand;
  
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [prevSlideIndex, setPrevSlideIndex] = useState(0);
  const [renderedSlides, setRenderedSlides] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [renderError, setRenderError] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transition, setTransition] = useState('fade');
  const [autoPlay, setAutoPlay] = useState(false);
  const [autoPlayInterval, setAutoPlayInterval] = useState(3000);
  const [isAddingToExpress, setIsAddingToExpress] = useState(false);
  const containerRef = useRef(null);
  const [canvasSize, setCanvasSize] = useState({ width: 400, height: 400 });
  const autoPlayRef = useRef(null);

  // Render slides when data changes
  useEffect(() => {
    if (!slides || slides.length === 0 || !brand) {
      console.log('Missing data:', { slides: !!slides, slidesLength: slides?.length, brand: !!brand });
      return;
    }
    
    const renderPreviews = async () => {
      try {
        setRenderError(null);
        const canvases = await renderAllSlides(slides, brand, 1080, 1080);
        const dataUrls = canvases.map(canvas => canvas.toDataURL('image/png'));
        setRenderedSlides(dataUrls);
      } catch (error) {
        console.error('Error rendering slides:', error);
        setRenderError(error.message);
      }
    };
    
    renderPreviews();
  }, [slides, brand]);

  // Responsive canvas sizing
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth - 48;
        const size = Math.min(containerWidth, 500);
        setCanvasSize({ width: size, height: size });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (autoPlay && renderedSlides.length > 0) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlideIndex(prev => (prev + 1) % slides.length);
      }, autoPlayInterval);
    }
    
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, autoPlayInterval, slides.length, renderedSlides.length]);

  // Navigation with transition
  const goToSlide = useCallback((index) => {
    if (index >= 0 && index < slides.length && index !== currentSlideIndex && !isTransitioning) {
      setPrevSlideIndex(currentSlideIndex);
      setIsTransitioning(true);
      setCurrentSlideIndex(index);
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, TRANSITIONS[transition].duration);
    }
  }, [currentSlideIndex, slides.length, isTransitioning, transition]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlideIndex + 1) % slides.length);
  }, [currentSlideIndex, slides.length, goToSlide]);
  
  const prevSlide = useCallback(() => {
    goToSlide(currentSlideIndex > 0 ? currentSlideIndex - 1 : slides.length - 1);
  }, [currentSlideIndex, slides.length, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
      if (e.key === 'Escape') {
        setAutoPlay(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Add all slides to Adobe Express
  const handleAddToExpress = useCallback(async () => {
    if (!canUseDocumentApi()) {
      showNotification('Adobe Express Document API not available', 'error');
      return;
    }

    setIsAddingToExpress(true);
    
    try {
      showNotification('Creating carousel in Adobe Express...', 'info');
      const result = await createCarousel(slides, brand);
      
      if (result.success) {
        showNotification(`Successfully created ${result.slideCount} slides in Adobe Express!`, 'success');
      } else {
        showNotification(`Failed to create slides: ${result.error}`, 'error');
      }
    } catch (error) {
      console.error('Error adding to Express:', error);
      showNotification('Error creating carousel in Adobe Express', 'error');
    } finally {
      setIsAddingToExpress(false);
    }
  }, [slides, brand, canUseDocumentApi, showNotification]);

  // Add current slide to Adobe Express
  const handleAddCurrentSlideToExpress = useCallback(async () => {
    if (!canUseDocumentApi()) {
      showNotification('Adobe Express Document API not available', 'error');
      return;
    }

    setIsAddingToExpress(true);
    
    try {
      const result = await createSingleSlide(slides[currentSlideIndex], brand);
      
      if (result.success) {
        showNotification('Slide added to Adobe Express!', 'success');
      } else {
        showNotification(`Failed to add slide: ${result.error}`, 'error');
      }
    } catch (error) {
      console.error('Error adding slide:', error);
      showNotification('Error adding slide to Adobe Express', 'error');
    } finally {
      setIsAddingToExpress(false);
    }
  }, [slides, currentSlideIndex, brand, canUseDocumentApi, showNotification]);

  // Export functions
  const downloadSingleSlide = useCallback(async (index) => {
    try {
      const canvases = await renderAllSlides([slides[index]], brand, 1080, 1080);
      const blob = await new Promise(resolve => canvases[0].toBlob(resolve, 'image/png', 1.0));
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `slide-${index + 1}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download slide.');
    }
  }, [slides, brand]);

  const downloadAllSlides = useCallback(async () => {
    setIsExporting(true);
    setExportProgress(0);
    
    try {
      const canvases = await renderAllSlides(slides, brand, 1080, 1080);
      
      for (let i = 0; i < canvases.length; i++) {
        setExportProgress(((i + 1) / canvases.length) * 100);
        
        const blob = await new Promise(resolve => canvases[i].toBlob(resolve, 'image/png', 1.0));
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `slide-${i + 1}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export slides.');
    } finally {
      setIsExporting(false);
      setExportProgress(0);
      setShowExportModal(false);
    }
  }, [slides, brand]);

  const downloadAsPDF = useCallback(async () => {
    setIsExporting(true);
    setExportProgress(0);
    
    try {
      const canvases = await renderAllSlides(slides, brand, 1080, 1080);
      
      const pdfCanvas = document.createElement('canvas');
      pdfCanvas.width = 1080;
      pdfCanvas.height = 1080 * canvases.length;
      const ctx = pdfCanvas.getContext('2d');
      
      canvases.forEach((canvas, i) => {
        ctx.drawImage(canvas, 0, i * 1080);
        setExportProgress(((i + 1) / canvases.length) * 100);
      });
      
      const blob = await new Promise(resolve => pdfCanvas.toBlob(resolve, 'image/png', 1.0));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'presentation.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('PDF export error:', error);
      alert('Failed to export presentation.');
    } finally {
      setIsExporting(false);
      setExportProgress(0);
      setShowExportModal(false);
    }
  }, [slides, brand]);

  const copyToClipboard = useCallback(async () => {
    try {
      const canvases = await renderAllSlides([slides[currentSlideIndex]], brand, 1080, 1080);
      const blob = await new Promise(resolve => canvases[0].toBlob(resolve, 'image/png', 1.0));
      
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      alert('Slide copied to clipboard!');
    } catch (error) {
      console.error('Copy error:', error);
      alert('Failed to copy. Try downloading instead.');
    }
  }, [slides, currentSlideIndex, brand]);

  // Get transition styles
  const getTransitionStyle = (isEntering) => {
    const duration = TRANSITIONS[transition].duration;
    
    switch (transition) {
      case 'fade':
        return {
          transition: `opacity ${duration}ms ease-in-out`,
          opacity: isTransitioning && !isEntering ? 0 : 1,
        };
      case 'slide':
        const direction = currentSlideIndex > prevSlideIndex ? 1 : -1;
        return {
          transition: `transform ${duration}ms ease-out`,
          transform: isTransitioning && !isEntering 
            ? `translateX(${direction * 100}%)` 
            : 'translateX(0)',
        };
      case 'zoom':
        return {
          transition: `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`,
          transform: isTransitioning && !isEntering ? 'scale(0.8)' : 'scale(1)',
          opacity: isTransitioning && !isEntering ? 0 : 1,
        };
      case 'flip':
        return {
          transition: `transform ${duration}ms ease-in-out`,
          transform: isTransitioning && !isEntering ? 'rotateY(90deg)' : 'rotateY(0)',
          transformStyle: 'preserve-3d',
        };
      case 'blur':
        return {
          transition: `filter ${duration}ms ease-out, opacity ${duration}ms ease-out`,
          filter: isTransitioning && !isEntering ? 'blur(20px)' : 'blur(0)',
          opacity: isTransitioning && !isEntering ? 0 : 1,
        };
      default:
        return {};
    }
  };

  const currentSlide = slides[currentSlideIndex];

  if (!slides || slides.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-slate-800/50 rounded-xl border border-slate-700">
        <p className="text-slate-400">No slides to preview</p>
      </div>
    );
  }

  if (!brand) {
    return (
      <div className="flex items-center justify-center h-64 bg-slate-800/50 rounded-xl border border-slate-700">
        <div className="text-center">
          <p className="text-slate-400 mb-2">Brand settings not found</p>
          <p className="text-sm text-slate-500">Please complete onboarding</p>
        </div>
      </div>
    );
  }

  if (renderError) {
    return (
      <div className="flex items-center justify-center h-64 bg-red-900/20 rounded-xl border border-red-700/50">
        <div className="text-center">
          <p className="text-red-400 mb-2">Error rendering slides</p>
          <p className="text-sm text-red-300">{renderError}</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Presentation</h3>
            <p className="text-sm text-slate-400">{slides.length} slides</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap">
          {/* Auto-play toggle */}
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className={`p-2 rounded-lg transition-colors ${
              autoPlay ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700/50 text-slate-400 hover:text-white'
            }`}
            title={autoPlay ? 'Stop auto-play' : 'Start auto-play'}
          >
            {autoPlay ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Add to Express button - Only show when in Adobe Express */}
          {isAdobeExpress && (
            <button
              onClick={handleAddToExpress}
              disabled={isAddingToExpress || !canUseDocumentApi()}
              className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg font-medium hover:from-red-600 hover:to-pink-600 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              title="Add all slides to Adobe Express document"
            >
              {isAddingToExpress ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <span>Add to Express</span>
                </>
              )}
            </button>
          )}
          
          <button
            onClick={() => setShowExportModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Export
          </button>
        </div>
      </div>

      {/* Transition Controls */}
      <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 flex-wrap">
        <span className="text-sm text-slate-400">Transition:</span>
        <div className="flex gap-1.5 flex-wrap">
          {Object.entries(TRANSITIONS).map(([key, { name }]) => (
            <button
              key={key}
              onClick={() => setTransition(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                transition === key
                  ? 'bg-violet-500 text-white'
                  : 'bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        
        {autoPlay && (
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-slate-500">Speed:</span>
            <select
              value={autoPlayInterval}
              onChange={(e) => setAutoPlayInterval(Number(e.target.value))}
              className="bg-slate-700 text-white text-xs rounded px-2 py-1 border border-slate-600"
            >
              <option value={2000}>2s</option>
              <option value={3000}>3s</option>
              <option value={5000}>5s</option>
              <option value={7000}>7s</option>
            </select>
          </div>
        )}
      </div>

      {/* Main Preview */}
      <div className="relative bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50">
        <div 
          className="relative mx-auto rounded-xl overflow-hidden shadow-2xl"
          style={{ 
            width: canvasSize.width, 
            height: canvasSize.height,
            perspective: '1000px',
          }}
        >
          {renderedSlides[currentSlideIndex] ? (
            <img 
              src={renderedSlides[currentSlideIndex]} 
              alt={`Slide ${currentSlideIndex + 1}`}
              className="w-full h-full object-cover"
              style={getTransitionStyle(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex flex-col items-center justify-center p-8 text-white text-center">
              <div className="animate-spin w-10 h-10 border-4 border-white border-t-transparent rounded-full mb-4" />
              <p className="font-semibold text-lg mb-2">Rendering slide {currentSlideIndex + 1}...</p>
              <p className="text-sm opacity-80 max-w-xs">
                {currentSlide?.headline || 'Generating presentation'}
              </p>
            </div>
          )}
          
          {/* Slide type badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs font-medium text-white uppercase tracking-wider">
              {currentSlide?.type || 'content'}
            </span>
          </div>

          {/* Quick actions */}
          <div className="absolute top-4 right-4 flex gap-2">
            {isAdobeExpress && (
              <button
                onClick={handleAddCurrentSlideToExpress}
                disabled={isAddingToExpress || !canUseDocumentApi()}
                className="p-2 bg-red-500/50 backdrop-blur-sm rounded-lg hover:bg-red-500/70 transition-colors disabled:opacity-50"
                title="Add this slide to Express"
              >
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </button>
            )}
            <button
              onClick={() => downloadSingleSlide(currentSlideIndex)}
              className="p-2 bg-black/50 backdrop-blur-sm rounded-lg hover:bg-black/70 transition-colors"
              title="Download this slide"
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
            <button
              onClick={copyToClipboard}
              className="p-2 bg-black/50 backdrop-blur-sm rounded-lg hover:bg-black/70 transition-colors"
              title="Copy to clipboard"
            >
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
            </button>
          </div>
          
          {/* Auto-play indicator */}
          {autoPlay && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs text-white font-medium">Auto-playing</span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prevSlide}
          disabled={isTransitioning}
          className={`absolute left-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-all hover:bg-white/20 hover:scale-110 ${
            isTransitioning ? 'opacity-50' : ''
          }`}
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={nextSlide}
          disabled={isTransitioning}
          className={`absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-all hover:bg-white/20 hover:scale-110 ${
            isTransitioning ? 'opacity-50' : ''
          }`}
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
          {slides.map((slide, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isTransitioning}
              className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                index === currentSlideIndex 
                  ? 'border-violet-500 ring-2 ring-violet-500/50 scale-105' 
                  : 'border-slate-600 hover:border-slate-500'
              }`}
            >
              {renderedSlides[index] ? (
                <img 
                  src={renderedSlides[index]} 
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-slate-700 flex items-center justify-center">
                  <div className="animate-spin w-4 h-4 border-2 border-violet-400 border-t-transparent rounded-full" />
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                <span className="text-[10px] font-bold text-white">{index + 1}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Slide info & progress */}
      <div className="flex items-center justify-between px-2 flex-wrap gap-2">
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">
            Slide <span className="text-white font-bold">{currentSlideIndex + 1}</span> of {slides.length}
          </span>
          <span className="text-sm text-slate-500 capitalize">• {currentSlide?.type || 'content'}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300"
              style={{ width: `${((currentSlideIndex + 1) / slides.length) * 100}%` }}
            />
          </div>
          <span className="text-xs text-slate-500">{Math.round(((currentSlideIndex + 1) / slides.length) * 100)}%</span>
        </div>
      </div>

      {/* Slide content details */}
      {currentSlide && (
        <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Content</h4>
          <div className="space-y-2">
            {currentSlide.headline && (
              <p className="text-white font-medium text-sm">{currentSlide.headline}</p>
            )}
            {currentSlide.body && (
              <p className="text-slate-400 text-xs line-clamp-2">{currentSlide.body}</p>
            )}
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-2xl p-6 max-w-md w-full mx-4 border border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Export Presentation</h3>
              <button 
                onClick={() => setShowExportModal(false)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {isExporting ? (
              <div className="py-8">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-violet-500/20 flex items-center justify-center">
                    <div className="animate-spin w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full" />
                  </div>
                  <p className="text-white font-medium">Exporting slides...</p>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
                <p className="text-center text-sm text-slate-400 mt-2">{Math.round(exportProgress)}%</p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Add to Express option - prominent when available */}
                {isAdobeExpress && (
                  <button
                    onClick={() => {
                      setShowExportModal(false);
                      handleAddToExpress();
                    }}
                    disabled={isAddingToExpress || !canUseDocumentApi()}
                    className="w-full p-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl text-white font-medium hover:from-red-600 hover:to-pink-600 transition-all flex items-center gap-4 disabled:opacity-50"
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p className="font-bold">Add to Adobe Express</p>
                      <p className="text-sm text-white/70">Create slides directly in document</p>
                    </div>
                  </button>
                )}

                <button
                  onClick={downloadAllSlides}
                  className="w-full p-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-xl text-white font-medium hover:from-violet-600 hover:to-fuchsia-600 transition-all flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-bold">Download All as PNG</p>
                    <p className="text-sm text-white/70">High-quality images</p>
                  </div>
                </button>

                <button
                  onClick={downloadAsPDF}
                  className="w-full p-4 bg-slate-700/50 hover:bg-slate-700 rounded-xl text-white font-medium transition-all flex items-center gap-4 border border-slate-600"
                >
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-bold">Download Combined</p>
                    <p className="text-sm text-slate-400">All slides in one image</p>
                  </div>
                </button>

                <button
                  onClick={() => downloadSingleSlide(currentSlideIndex)}
                  className="w-full p-4 bg-slate-700/50 hover:bg-slate-700 rounded-xl text-white font-medium transition-all flex items-center gap-4 border border-slate-600"
                >
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-bold">Current Slide</p>
                    <p className="text-sm text-slate-400">Slide {currentSlideIndex + 1}</p>
                  </div>
                </button>

                <div className="pt-3 border-t border-slate-700 text-center">
                  <p className="text-xs text-slate-500">
                    ⌨️ Arrow keys or Space to navigate • Esc to stop auto-play
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CanvasPPTPreview;
