import React, { useState } from 'react';
import { 
  Lightbulb, Quote, BarChart3, ArrowRight, 
  Target, Rocket, Star, Heart, CheckCircle, Zap,
  TrendingUp, Award, Users, BookOpen, ChevronRight,
  Play, ExternalLink, Sparkles
} from 'lucide-react';
import { generateGradients, generatePatterns, getContrastColor, getStockImage } from '../../services/imageApi';

const ICONS = {
  lightbulb: Lightbulb,
  chart: BarChart3,
  target: Target,
  rocket: Rocket,
  star: Star,
  heart: Heart,
  check: CheckCircle,
  arrow: ArrowRight,
  zap: Zap,
  trending: TrendingUp,
  award: Award,
  users: Users,
  book: BookOpen,
};

export default function SlidePreview({ slide, brand, slideIndex = 0, interactive = true, customImage = null }) {
  const { colors, typography, logo } = brand;
  const [hoveredTip, setHoveredTip] = useState(null);
  const [expandedItem, setExpandedItem] = useState(null);
  
  // Use custom image if provided, otherwise use stock image
  const bgImage = customImage || (slide.image_keyword ? getStockImage(slide.image_keyword, slideIndex) : null);
  
  // Generate dynamic backgrounds
  const gradients = generateGradients(colors.primary, colors.secondary);
  const patterns = generatePatterns('#FFFFFF');
  const gradient = gradients[slideIndex % gradients.length];
  const pattern = patterns[slideIndex % patterns.length];
  
  const getLogoPosition = () => {
    const positions = {
      'top-left': 'top-3 left-3',
      'top-right': 'top-3 right-3',
      'bottom-left': 'bottom-3 left-3',
      'bottom-right': 'bottom-3 right-3',
    };
    return positions[logo?.position] || 'top-3 left-3';
  };

  const getLogoSize = () => {
    const sizes = { small: 'h-5', medium: 'h-8', large: 'h-12' };
    return sizes[logo?.size] || 'h-8';
  };

  // Background layer with image and gradient overlay
  const BackgroundLayer = ({ children, className = '' }) => (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {bgImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}
      <div 
        className="absolute inset-0"
        style={{ 
          background: bgImage 
            ? `linear-gradient(135deg, ${colors.primary}E8 0%, ${colors.secondary}D9 100%)`
            : gradient
        }}
      />
      <div className="absolute inset-0 opacity-15" style={{ backgroundImage: pattern }} />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );

  const renderTitleSlide = () => (
    <BackgroundLayer>
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: colors.accent, transform: 'translate(30%, -30%)' }} />
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-0.5 bg-white/40 rounded-full" />
          <Sparkles className="w-5 h-5 text-white/80" />
          <div className="w-8 h-0.5 bg-white/40 rounded-full" />
        </div>
        
        <h1 className="text-2xl font-bold text-white mb-3 leading-tight drop-shadow-lg"
          style={{ fontFamily: typography.heading_font }}>
          {slide.headline}
        </h1>
        
        {slide.subheadline && (
          <p className="text-sm text-white/90 max-w-xs leading-relaxed"
            style={{ fontFamily: typography.body_font }}>
            {slide.subheadline}
          </p>
        )}
        
        {interactive && (
          <button className="mt-6 px-5 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium flex items-center gap-2 transition-all backdrop-blur-sm border border-white/30">
            <Play className="w-4 h-4" />
            Swipe to explore
          </button>
        )}
      </div>
    </BackgroundLayer>
  );

  const renderContentSlide = () => {
    const Icon = ICONS[slide.icon] || Lightbulb;
    const tips = slide.tips || [];
    
    return (
      <BackgroundLayer>
        <div className="relative z-10 flex flex-col h-full p-5">
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <div className="p-2.5 rounded-xl shadow-lg flex-shrink-0"
              style={{ backgroundColor: colors.accent, boxShadow: `0 8px 24px ${colors.accent}50` }}>
              <Icon className="w-5 h-5" style={{ color: getContrastColor(colors.accent) }} />
            </div>
            <h2 className="text-lg font-bold text-white leading-tight pt-1"
              style={{ fontFamily: typography.heading_font }}>
              {slide.headline}
            </h2>
          </div>
          
          {/* Body */}
          {slide.body && (
            <p className="text-white/90 text-sm leading-relaxed mb-4 flex-grow"
              style={{ fontFamily: typography.body_font }}>
              {slide.body}
            </p>
          )}
          
          {/* Interactive Tips */}
          {tips.length > 0 && (
            <div className="space-y-2 mt-auto">
              <p className="text-white/60 text-xs font-medium uppercase tracking-wide">Quick Tips</p>
              {tips.map((tip, idx) => (
                <div key={idx}
                  className={`p-2.5 rounded-lg transition-all cursor-pointer ${
                    hoveredTip === idx 
                      ? 'bg-white/25 scale-[1.02]' 
                      : 'bg-white/10 hover:bg-white/15'
                  }`}
                  onMouseEnter={() => interactive && setHoveredTip(idx)}
                  onMouseLeave={() => setHoveredTip(null)}
                  onClick={() => interactive && setHoveredTip(hoveredTip === idx ? null : idx)}>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-white/80 flex-shrink-0" />
                    <span className="text-white/90 text-xs leading-snug">{tip}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </BackgroundLayer>
    );
  };

  const renderQuoteSlide = () => (
    <BackgroundLayer>
      <div className="absolute top-4 left-4 opacity-20">
        <svg className="w-24 h-24" viewBox="0 0 24 24" fill="white">
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
        </svg>
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-6">
        <blockquote className="text-lg text-white italic text-center leading-relaxed max-w-sm mb-4"
          style={{ fontFamily: typography.body_font }}>
          "{slide.headline}"
        </blockquote>
        
        {slide.quote_attribution && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-0.5 rounded-full" style={{ backgroundColor: colors.accent }} />
            <p className="text-white/90 font-medium text-sm">{slide.quote_attribution}</p>
            <div className="w-10 h-0.5 rounded-full" style={{ backgroundColor: colors.accent }} />
          </div>
        )}
        
        {slide.context && (
          <p className="text-white/70 text-xs text-center mt-4 max-w-xs"
            style={{ fontFamily: typography.body_font }}>
            {slide.context}
          </p>
        )}
      </div>
    </BackgroundLayer>
  );

  const renderStatsSlide = () => (
    <BackgroundLayer>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {[96, 72, 48].map((size, i) => (
          <div key={i} className={`w-${size} h-${size} rounded-full border border-white/${10 + i * 5} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`}
            style={{ width: `${size * 4}px`, height: `${size * 4}px` }} />
        ))}
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="text-5xl font-bold text-white mb-2"
          style={{ fontFamily: typography.heading_font, textShadow: `0 0 40px ${colors.accent}60` }}>
          {slide.stat_value || slide.headline}
        </div>
        
        <p className="text-white/90 font-medium text-sm mb-3">{slide.stat_label || slide.body}</p>
        
        {slide.comparison && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white/80 text-xs">
            <TrendingUp className="w-3 h-3" />
            {slide.comparison}
          </div>
        )}
        
        {slide.stat_context && (
          <p className="text-white/70 text-xs mt-4 max-w-xs leading-relaxed"
            style={{ fontFamily: typography.body_font }}>
            {slide.stat_context}
          </p>
        )}
      </div>
    </BackgroundLayer>
  );

  const renderListSlide = () => {
    const items = slide.items || [];
    
    return (
      <BackgroundLayer>
        <div className="absolute left-0 top-8 bottom-8 w-1 rounded-r-full"
          style={{ backgroundColor: colors.accent }} />
        
        <div className="relative z-10 flex flex-col h-full p-5 pl-6">
          <h2 className="text-lg font-bold text-white mb-2"
            style={{ fontFamily: typography.heading_font }}>
            {slide.headline}
          </h2>
          
          {slide.list_intro && (
            <p className="text-white/70 text-xs mb-3">{slide.list_intro}</p>
          )}
          
          <ul className="space-y-2 overflow-y-auto flex-grow">
            {items.map((item, idx) => (
              <li key={idx}
                className={`flex items-start gap-2.5 p-2 rounded-lg transition-all cursor-pointer ${
                  expandedItem === idx ? 'bg-white/20' : 'bg-white/5 hover:bg-white/10'
                }`}
                onClick={() => interactive && setExpandedItem(expandedItem === idx ? null : idx)}>
                <span className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: colors.accent, color: getContrastColor(colors.accent) }}>
                  {idx + 1}
                </span>
                <span className="text-white/90 text-xs leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </BackgroundLayer>
    );
  };

  const renderTipsSlide = () => {
    const tips = slide.tips || [];
    
    return (
      <BackgroundLayer>
        <div className="relative z-10 flex flex-col h-full p-5">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-white" />
            <h2 className="text-lg font-bold text-white"
              style={{ fontFamily: typography.heading_font }}>
              {slide.headline}
            </h2>
          </div>
          
          <div className="space-y-3 flex-grow">
            {tips.map((tip, idx) => (
              <div key={idx}
                className={`p-3 rounded-xl transition-all ${
                  hoveredTip === idx ? 'bg-white/25 scale-[1.01]' : 'bg-white/10 hover:bg-white/15'
                }`}
                onMouseEnter={() => interactive && setHoveredTip(idx)}
                onMouseLeave={() => setHoveredTip(null)}>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: colors.accent }}>
                    <span className="text-xs font-bold" style={{ color: getContrastColor(colors.accent) }}>
                      {idx + 1}
                    </span>
                  </div>
                  <div>
                    {typeof tip === 'object' ? (
                      <>
                        <p className="text-white font-medium text-sm">{tip.title}</p>
                        <p className="text-white/70 text-xs mt-1">{tip.description}</p>
                      </>
                    ) : (
                      <p className="text-white/90 text-sm">{tip}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BackgroundLayer>
    );
  };

  const renderCtaSlide = () => {
    const benefits = slide.benefits || [];
    
    return (
      <BackgroundLayer>
        <div className="absolute top-12 right-12 w-32 h-32 rounded-full blur-3xl opacity-50"
          style={{ backgroundColor: colors.accent }} />
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-5 text-center">
          <h2 className="text-xl font-bold text-white mb-2"
            style={{ fontFamily: typography.heading_font }}>
            {slide.headline}
          </h2>
          
          {slide.body && (
            <p className="text-white/85 text-sm mb-4 max-w-xs leading-relaxed"
              style={{ fontFamily: typography.body_font }}>
              {slide.body}
            </p>
          )}
          
          {/* Benefits */}
          {benefits.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-1.5 px-2.5 py-1 bg-white/15 rounded-full text-white/90 text-xs">
                  <CheckCircle className="w-3 h-3" />
                  {benefit}
                </div>
              ))}
            </div>
          )}
          
          {/* Primary CTA */}
          <button className="px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-xl transition-all hover:scale-105"
            style={{ backgroundColor: colors.accent, color: getContrastColor(colors.accent), boxShadow: `0 8px 32px ${colors.accent}50` }}>
            {slide.cta_text || 'Get Started'}
            <ArrowRight className="w-4 h-4" />
          </button>
          
          {/* Secondary CTA */}
          {slide.cta_secondary && (
            <button className="mt-3 px-4 py-2 text-white/80 text-sm flex items-center gap-1 hover:text-white transition-colors">
              <ExternalLink className="w-3 h-3" />
              {slide.cta_secondary}
            </button>
          )}
        </div>
      </BackgroundLayer>
    );
  };

  const renderSlideContent = () => {
    switch (slide.type) {
      case 'title': return renderTitleSlide();
      case 'content': return renderContentSlide();
      case 'quote': return renderQuoteSlide();
      case 'stats': return renderStatsSlide();
      case 'list': return renderListSlide();
      case 'tips': return renderTipsSlide();
      case 'cta': return renderCtaSlide();
      default: return renderContentSlide();
    }
  };

  return (
    <div className="relative w-full h-full">
      {renderSlideContent()}
      
      {logo?.url && (
        <div className={`absolute ${getLogoPosition()} z-20`}>
          <img src={logo.url} alt="Logo" className={`object-contain ${getLogoSize()} drop-shadow-xl`} />
        </div>
      )}
      
      <div className="absolute bottom-2 right-2 z-20">
        <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-black/30 text-white/80 backdrop-blur-sm">
          {(slideIndex + 1).toString().padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
