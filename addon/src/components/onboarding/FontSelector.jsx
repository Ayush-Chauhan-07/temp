import React from 'react';
import { Type, Check } from 'lucide-react';

const HEADING_FONTS = [
  { value: 'Montserrat', label: 'Montserrat', category: 'Modern', weight: '700' },
  { value: 'Playfair Display', label: 'Playfair Display', category: 'Elegant', weight: '600' },
  { value: 'Poppins', label: 'Poppins', category: 'Friendly', weight: '600' },
  { value: 'Space Grotesk', label: 'Space Grotesk', category: 'Tech', weight: '600' },
  { value: 'Raleway', label: 'Raleway', category: 'Sleek', weight: '700' },
  { value: 'Outfit', label: 'Outfit', category: 'Clean', weight: '600' },
];

const BODY_FONTS = [
  { value: 'Open Sans', label: 'Open Sans', category: 'Classic' },
  { value: 'DM Sans', label: 'DM Sans', category: 'Modern' },
  { value: 'Inter', label: 'Inter', category: 'Neutral' },
  { value: 'Poppins', label: 'Poppins', category: 'Friendly' },
  { value: 'Raleway', label: 'Raleway', category: 'Elegant' },
  { value: 'Space Grotesk', label: 'Space Grotesk', category: 'Tech' },
];

const SIZE_OPTIONS = [
  { value: 'small', label: 'Compact', description: 'More content, smaller text' },
  { value: 'medium', label: 'Standard', description: 'Balanced readability' },
  { value: 'large', label: 'Bold', description: 'Maximum impact' },
];

export default function FontSelector({ typography, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...typography, [key]: value });
  };

  return (
    <div className="space-y-6">
      {/* Heading font */}
      <div>
        <label className="block text-sm font-medium text-adobe-gray-700 mb-3">
          Heading Font
        </label>
        <div className="grid grid-cols-2 gap-3">
          {HEADING_FONTS.map((font) => {
            const isSelected = typography.heading_font === font.value;
            return (
              <button
                key={font.value}
                onClick={() => handleChange('heading_font', font.value)}
                className={`
                  relative p-4 rounded-xl border-2 text-left transition-all group
                  ${isSelected
                    ? 'border-brand-primary bg-brand-primary/5'
                    : 'border-adobe-gray-200 hover:border-adobe-gray-300 hover:bg-adobe-gray-50'
                  }
                `}
              >
                <span
                  className="block text-xl mb-1"
                  style={{ fontFamily: font.value, fontWeight: font.weight }}
                >
                  {font.label}
                </span>
                <span className="text-xs text-adobe-gray-500">
                  {font.category}
                </span>
                
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body font */}
      <div>
        <label className="block text-sm font-medium text-adobe-gray-700 mb-3">
          Body Font
        </label>
        <div className="grid grid-cols-2 gap-3">
          {BODY_FONTS.map((font) => {
            const isSelected = typography.body_font === font.value;
            return (
              <button
                key={font.value}
                onClick={() => handleChange('body_font', font.value)}
                className={`
                  relative p-4 rounded-xl border-2 text-left transition-all
                  ${isSelected
                    ? 'border-brand-primary bg-brand-primary/5'
                    : 'border-adobe-gray-200 hover:border-adobe-gray-300 hover:bg-adobe-gray-50'
                  }
                `}
              >
                <span
                  className="block text-base mb-1"
                  style={{ fontFamily: font.value }}
                >
                  {font.label}
                </span>
                <span className="text-xs text-adobe-gray-500">
                  {font.category}
                </span>
                
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size preference */}
      <div>
        <label className="block text-sm font-medium text-adobe-gray-700 mb-3">
          Text Size Preference
        </label>
        <div className="grid grid-cols-3 gap-2">
          {SIZE_OPTIONS.map((size) => {
            const isSelected = typography.heading_size === size.value;
            return (
              <button
                key={size.value}
                onClick={() => handleChange('heading_size', size.value)}
                className={`
                  py-3 px-2 rounded-xl border-2 font-medium transition-all text-center
                  ${isSelected
                    ? 'border-brand-primary bg-brand-primary text-white'
                    : 'border-adobe-gray-200 hover:border-adobe-gray-300 text-adobe-gray-700'
                  }
                `}
              >
                <span className="block text-sm font-semibold">{size.label}</span>
                <span className={`block text-xs mt-0.5 ${isSelected ? 'text-white/80' : 'text-adobe-gray-500'}`}>
                  {size.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview */}
      <div className="p-5 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
        <div className="text-center">
          <h4
            className="text-2xl font-bold text-white mb-2"
            style={{ fontFamily: typography.heading_font }}
          >
            Your Headlines Look Like This
          </h4>
          <p
            className="text-white/80"
            style={{ fontFamily: typography.body_font }}
          >
            And your body text will appear in this style. It should be easy to read and scan quickly on any device.
          </p>
        </div>
      </div>
    </div>
  );
}
