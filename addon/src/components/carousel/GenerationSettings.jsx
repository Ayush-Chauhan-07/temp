import React, { useState } from 'react';
import { Wand2, FileText, BookOpen, Briefcase, Lightbulb, Minus, Plus, Layers, AlignLeft, AlignCenter, AlignJustify } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { contentApi } from '../../services/contentApi';
import Button from '../common/Button';
import Card, { CardBody } from '../common/Card';

const TEMPLATES = [
  {
    id: 'blog_summary',
    name: 'Blog Summary',
    description: 'Key takeaways from articles',
    icon: FileText,
  },
  {
    id: 'how_to',
    name: 'How-To Guide',
    description: 'Step-by-step instructions',
    icon: BookOpen,
  },
  {
    id: 'case_study',
    name: 'Case Study',
    description: 'Results-driven narrative',
    icon: Briefcase,
  },
  {
    id: 'thought_leadership',
    name: 'Thought Leadership',
    description: 'Insights and quotes',
    icon: Lightbulb,
  },
];

const TONES = [
  { id: 'professional', name: 'Professional', emoji: '💼' },
  { id: 'casual', name: 'Casual', emoji: '😊' },
  { id: 'educational', name: 'Educational', emoji: '📚' },
  { id: 'inspirational', name: 'Inspirational', emoji: '✨' },
];

const CONTENT_DENSITY = [
  { 
    id: 'low', 
    name: 'Minimal', 
    description: 'Clean & impactful',
    icon: AlignLeft,
    details: 'Large text, lots of whitespace, one idea per slide'
  },
  { 
    id: 'medium', 
    name: 'Balanced', 
    description: 'Best of both',
    icon: AlignCenter,
    details: 'Moderate text with supporting details'
  },
  { 
    id: 'high', 
    name: 'Detailed', 
    description: 'Information-rich',
    icon: AlignJustify,
    details: 'More content, bullet points, comprehensive'
  },
];

export default function GenerationSettings({ extractedContent, settings, onSettingsChange, onGenerate, onBack }) {
  const { userId, showNotification } = useApp();
  const [loading, setLoading] = useState(false);

  const handleTemplateChange = (templateType) => {
    onSettingsChange({ ...settings, templateType });
  };

  const handleToneChange = (tone) => {
    onSettingsChange({ ...settings, tone });
  };

  const handleDensityChange = (density) => {
    onSettingsChange({ ...settings, contentDensity: density });
  };

  const handleSlideCountChange = (delta) => {
    const newCount = Math.min(15, Math.max(3, settings.slideCount + delta));
    onSettingsChange({ ...settings, slideCount: newCount });
  };

  const handleGenerate = async () => {
    setLoading(true);

    try {
      const response = await contentApi.generateCarousel(userId, {
        extractedContent,
        templateType: settings.templateType,
        tone: settings.tone,
        slideCount: settings.slideCount,
        contentDensity: settings.contentDensity || 'medium',
      });

      if (response.success && response.carousel) {
        onGenerate(response.carousel);
        showNotification('Carousel generated successfully!', 'success');
      } else {
        showNotification('Failed to generate carousel', 'error');
      }
    } catch (err) {
      console.error('Generation error:', err);
      showNotification(err.message || 'Failed to generate carousel', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Content Density - NEW */}
      <div>
        <h3 className="font-semibold text-adobe-gray-900 mb-3 flex items-center gap-2">
          <Layers className="w-4 h-4 text-brand-primary" />
          Content Density
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {CONTENT_DENSITY.map((density) => {
            const Icon = density.icon;
            const isSelected = (settings.contentDensity || 'medium') === density.id;

            return (
              <button
                key={density.id}
                onClick={() => handleDensityChange(density.id)}
                className={`
                  p-4 rounded-xl border-2 text-center transition-all
                  ${isSelected
                    ? 'border-brand-primary bg-brand-primary/5 shadow-md'
                    : 'border-adobe-gray-200 hover:border-adobe-gray-300'
                  }
                `}
              >
                <div className={`
                  w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-2
                  ${isSelected ? 'bg-brand-primary text-white' : 'bg-adobe-gray-100 text-adobe-gray-600'}
                `}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className={`font-semibold text-sm ${isSelected ? 'text-brand-primary' : 'text-adobe-gray-900'}`}>
                  {density.name}
                </h4>
                <p className="text-xs text-adobe-gray-500 mt-1">{density.description}</p>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-adobe-gray-500 mt-2 text-center">
          {CONTENT_DENSITY.find(d => d.id === (settings.contentDensity || 'medium'))?.details}
        </p>
      </div>

      {/* Template selection */}
      <div>
        <h3 className="font-semibold text-adobe-gray-900 mb-3">Template Style</h3>
        <div className="grid grid-cols-2 gap-3">
          {TEMPLATES.map((template) => {
            const Icon = template.icon;
            const isSelected = settings.templateType === template.id;

            return (
              <button
                key={template.id}
                onClick={() => handleTemplateChange(template.id)}
                className={`
                  p-3 rounded-xl border-2 text-left transition-all
                  ${isSelected
                    ? 'border-brand-primary bg-brand-primary/5'
                    : 'border-adobe-gray-200 hover:border-adobe-gray-300'
                  }
                `}
              >
                <div className={`
                  p-2 rounded-lg w-fit mb-2
                  ${isSelected ? 'bg-brand-primary text-white' : 'bg-adobe-gray-100 text-adobe-gray-600'}
                `}>
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className={`font-medium text-sm ${isSelected ? 'text-brand-primary' : 'text-adobe-gray-900'}`}>
                  {template.name}
                </h4>
                <p className="text-xs text-adobe-gray-500">{template.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tone selection */}
      <div>
        <h3 className="font-semibold text-adobe-gray-900 mb-3">Content Tone</h3>
        <div className="flex flex-wrap gap-2">
          {TONES.map((tone) => (
            <button
              key={tone.id}
              onClick={() => handleToneChange(tone.id)}
              className={`
                px-4 py-2 rounded-full border-2 font-medium text-sm transition-all
                ${settings.tone === tone.id
                  ? 'border-brand-primary bg-brand-primary text-white'
                  : 'border-adobe-gray-200 hover:border-adobe-gray-300 text-adobe-gray-700'
                }
              `}
            >
              <span className="mr-1">{tone.emoji}</span>
              {tone.name}
            </button>
          ))}
        </div>
      </div>

      {/* Slide count */}
      <div>
        <h3 className="font-semibold text-adobe-gray-900 mb-3">Number of Slides</h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleSlideCountChange(-1)}
            disabled={settings.slideCount <= 3}
            className="p-2 rounded-lg border border-adobe-gray-200 hover:bg-adobe-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Minus className="w-5 h-5 text-adobe-gray-600" />
          </button>
          <div className="flex-1 text-center">
            <span className="text-3xl font-bold text-adobe-gray-900">{settings.slideCount}</span>
            <span className="text-adobe-gray-500 ml-2">slides</span>
          </div>
          <button
            onClick={() => handleSlideCountChange(1)}
            disabled={settings.slideCount >= 15}
            className="p-2 rounded-lg border border-adobe-gray-200 hover:bg-adobe-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5 text-adobe-gray-600" />
          </button>
        </div>
        <p className="text-xs text-adobe-gray-500 text-center mt-2">
          Recommended: 5-10 slides for optimal engagement
        </p>
      </div>

      {/* Generate button */}
      <div className="pt-4">
        <Button
          onClick={handleGenerate}
          loading={loading}
          className="w-full py-4 text-lg"
        >
          <Wand2 className="w-5 h-5" />
          {loading ? 'Generating Carousel...' : 'Generate Carousel'}
        </Button>
      </div>
    </div>
  );
}
