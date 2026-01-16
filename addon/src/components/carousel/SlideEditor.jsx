import React, { useState } from 'react';
import { Wand2, Save, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { contentApi } from '../../services/contentApi';
import Button from '../common/Button';
import Input from '../common/Input';
import SlidePreview from './SlidePreview';

export default function SlideEditor({ slide, slideIndex, brand, tone, onSave, onCancel }) {
  const { userId, showNotification } = useApp();
  const [editedSlide, setEditedSlide] = useState({ ...slide });
  const [feedback, setFeedback] = useState('');
  const [refining, setRefining] = useState(false);

  const handleFieldChange = (field, value) => {
    setEditedSlide(prev => ({ ...prev, [field]: value }));
  };

  const handleRefineWithAI = async () => {
    if (!feedback.trim()) {
      showNotification('Please describe how you want to change the slide', 'warning');
      return;
    }

    setRefining(true);

    try {
      const response = await contentApi.refineSlide(userId, {
        slideId: slide.id,
        currentContent: JSON.stringify(editedSlide),
        feedback,
        tone,
      });

      if (response.success && response.refined?.slide) {
        setEditedSlide(response.refined.slide);
        setFeedback('');
        showNotification('Slide refined successfully!', 'success');
      }
    } catch (err) {
      console.error('Refinement error:', err);
      showNotification('Failed to refine slide', 'error');
    } finally {
      setRefining(false);
    }
  };

  const renderFields = () => {
    switch (slide.type) {
      case 'title':
        return (
          <>
            <Input
              label="Headline"
              value={editedSlide.headline || ''}
              onChange={(e) => handleFieldChange('headline', e.target.value)}
            />
            <Input
              label="Subheadline"
              value={editedSlide.subheadline || ''}
              onChange={(e) => handleFieldChange('subheadline', e.target.value)}
            />
          </>
        );

      case 'content':
        return (
          <>
            <Input
              label="Headline"
              value={editedSlide.headline || ''}
              onChange={(e) => handleFieldChange('headline', e.target.value)}
            />
            <div>
              <label className="block text-sm font-medium text-adobe-gray-700 mb-1">
                Body Text
              </label>
              <textarea
                value={editedSlide.body || ''}
                onChange={(e) => handleFieldChange('body', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-adobe-gray-300 bg-white text-adobe-gray-900 placeholder-adobe-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
              />
            </div>
          </>
        );

      case 'quote':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-adobe-gray-700 mb-1">
                Quote Text
              </label>
              <textarea
                value={editedSlide.headline || ''}
                onChange={(e) => handleFieldChange('headline', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-adobe-gray-300 bg-white text-adobe-gray-900 placeholder-adobe-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
              />
            </div>
            <Input
              label="Attribution"
              value={editedSlide.quote_attribution || ''}
              onChange={(e) => handleFieldChange('quote_attribution', e.target.value)}
            />
          </>
        );

      case 'stats':
        return (
          <>
            <Input
              label="Statistic Value"
              value={editedSlide.stat_value || editedSlide.headline || ''}
              onChange={(e) => handleFieldChange('stat_value', e.target.value)}
            />
            <Input
              label="Statistic Label"
              value={editedSlide.stat_label || editedSlide.body || ''}
              onChange={(e) => handleFieldChange('stat_label', e.target.value)}
            />
          </>
        );

      case 'cta':
        return (
          <>
            <Input
              label="Headline"
              value={editedSlide.headline || ''}
              onChange={(e) => handleFieldChange('headline', e.target.value)}
            />
            <Input
              label="Body Text"
              value={editedSlide.body || ''}
              onChange={(e) => handleFieldChange('body', e.target.value)}
            />
            <Input
              label="Button Text"
              value={editedSlide.cta_text || ''}
              onChange={(e) => handleFieldChange('cta_text', e.target.value)}
            />
          </>
        );

      default:
        return (
          <Input
            label="Headline"
            value={editedSlide.headline || ''}
            onChange={(e) => handleFieldChange('headline', e.target.value)}
          />
        );
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-adobe-gray-900">
          Edit Slide {slideIndex + 1}
        </h3>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-adobe-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-adobe-gray-500" />
        </button>
      </div>

      {/* Preview */}
      <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-md border border-adobe-gray-200">
        <SlidePreview slide={editedSlide} brand={brand} slideIndex={slideIndex} />
      </div>

      {/* Edit fields */}
      <div className="space-y-4 p-4 bg-adobe-gray-50 rounded-xl">
        <h4 className="font-medium text-adobe-gray-900">Edit Content</h4>
        {renderFields()}
      </div>

      {/* AI refinement */}
      <div className="p-4 bg-gradient-to-r from-brand-primary/5 to-brand-secondary/5 rounded-xl border border-brand-primary/20">
        <h4 className="font-medium text-adobe-gray-900 mb-2 flex items-center gap-2">
          <Wand2 className="w-4 h-4 text-brand-primary" />
          Refine with AI
        </h4>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Describe how you'd like to change this slide... (e.g., 'Make it more concise' or 'Add more urgency')"
          rows={2}
          className="w-full px-4 py-3 rounded-lg border border-adobe-gray-200 bg-white text-adobe-gray-900 placeholder-adobe-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent text-sm"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefineWithAI}
          loading={refining}
          className="mt-2"
        >
          <Wand2 className="w-4 h-4" />
          {refining ? 'Refining...' : 'Refine'}
        </Button>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="secondary" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button onClick={() => onSave(editedSlide)} className="flex-1">
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}

