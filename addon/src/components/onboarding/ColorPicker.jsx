import React, { useState } from 'react';
import { Pipette, RotateCcw, Palette } from 'lucide-react';

const PRESET_PALETTES = [
  {
    name: 'Ocean Blue',
    colors: { primary: '#0EA5E9', secondary: '#0369A1', accent: '#FCD34D' },
    preview: 'from-sky-500 to-sky-700',
  },
  {
    name: 'Royal Purple',
    colors: { primary: '#8B5CF6', secondary: '#6D28D9', accent: '#F472B6' },
    preview: 'from-violet-500 to-purple-700',
  },
  {
    name: 'Forest Green',
    colors: { primary: '#10B981', secondary: '#047857', accent: '#FB923C' },
    preview: 'from-emerald-500 to-emerald-700',
  },
  {
    name: 'Sunset Orange',
    colors: { primary: '#F97316', secondary: '#C2410C', accent: '#A78BFA' },
    preview: 'from-orange-500 to-orange-700',
  },
  {
    name: 'Midnight',
    colors: { primary: '#1E293B', secondary: '#0F172A', accent: '#38BDF8' },
    preview: 'from-slate-800 to-slate-900',
  },
  {
    name: 'Rose',
    colors: { primary: '#EC4899', secondary: '#BE185D', accent: '#34D399' },
    preview: 'from-pink-500 to-pink-700',
  },
  {
    name: 'Coral Reef',
    colors: { primary: '#F43F5E', secondary: '#E11D48', accent: '#06B6D4' },
    preview: 'from-rose-500 to-rose-700',
  },
  {
    name: 'Electric',
    colors: { primary: '#6366F1', secondary: '#4F46E5', accent: '#FBBF24' },
    preview: 'from-indigo-500 to-indigo-700',
  },
  {
    name: 'Nature',
    colors: { primary: '#84CC16', secondary: '#65A30D', accent: '#F87171' },
    preview: 'from-lime-500 to-lime-700',
  },
];

const COLOR_FIELDS = [
  { key: 'primary', label: 'Primary Color', description: 'Main brand color for backgrounds' },
  { key: 'secondary', label: 'Secondary Color', description: 'Gradient and accent backgrounds' },
  { key: 'accent', label: 'Accent Color', description: 'Buttons, highlights, and CTAs' },
];

export default function ColorPicker({ colors, onChange }) {
  const [activeField, setActiveField] = useState(null);

  const handleColorChange = (key, value) => {
    onChange({ ...colors, [key]: value });
  };

  const handlePresetSelect = (preset) => {
    onChange({
      ...colors,
      ...preset.colors,
    });
  };

  const handleReset = () => {
    onChange({
      primary: '#0EA5E9',
      secondary: '#0369A1',
      accent: '#FCD34D',
      background: '#FFFFFF',
      text: '#1F2937',
      text_light: '#6B7280',
    });
  };

  return (
    <div className="space-y-6">
      {/* Preset palettes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-adobe-gray-700 flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Quick Presets
          </h3>
          <button
            onClick={handleReset}
            className="text-sm text-adobe-gray-500 hover:text-adobe-gray-700 flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {PRESET_PALETTES.map((preset) => {
            const isSelected = 
              colors.primary === preset.colors.primary && 
              colors.secondary === preset.colors.secondary;
            
            return (
              <button
                key={preset.name}
                onClick={() => handlePresetSelect(preset)}
                className={`
                  group relative p-2 rounded-xl border-2 transition-all hover:shadow-md
                  ${isSelected 
                    ? 'border-brand-primary ring-2 ring-brand-primary/20' 
                    : 'border-adobe-gray-200 hover:border-adobe-gray-300'
                  }
                `}
              >
                {/* Color preview gradient */}
                <div 
                  className="h-10 rounded-lg mb-2 relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${preset.colors.primary} 0%, ${preset.colors.secondary} 100%)`
                  }}
                >
                  {/* Accent dot */}
                  <div 
                    className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white/50"
                    style={{ backgroundColor: preset.colors.accent }}
                  />
                </div>
                <span className="text-xs text-adobe-gray-600 group-hover:text-adobe-gray-900 font-medium">
                  {preset.name}
                </span>
                
                {isSelected && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom color pickers */}
      <div>
        <h3 className="text-sm font-medium text-adobe-gray-700 mb-3">Fine-tune Colors</h3>
        <div className="space-y-4">
          {COLOR_FIELDS.map((field) => (
            <div key={field.key} className="flex items-center gap-4 p-3 bg-adobe-gray-50 rounded-xl">
              <div className="relative">
                <input
                  type="color"
                  value={colors[field.key]}
                  onChange={(e) => handleColorChange(field.key, e.target.value)}
                  className="w-12 h-12 rounded-xl cursor-pointer border-2 border-adobe-gray-200 hover:border-adobe-gray-300 transition-colors"
                  style={{ 
                    backgroundColor: colors[field.key],
                  }}
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-adobe-gray-900">
                  {field.label}
                </label>
                <p className="text-xs text-adobe-gray-500">{field.description}</p>
              </div>
              <input
                type="text"
                value={colors[field.key]}
                onChange={(e) => handleColorChange(field.key, e.target.value)}
                className="w-24 px-3 py-2 text-sm font-mono bg-white border border-adobe-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary uppercase"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Live preview */}
      <div>
        <h3 className="text-sm font-medium text-adobe-gray-700 mb-3">Preview</h3>
        <div 
          className="p-6 rounded-xl relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`
          }}
        >
          {/* Decorative element */}
          <div 
            className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-30 transform translate-x-8 -translate-y-8"
            style={{ backgroundColor: colors.accent }}
          />
          
          <div className="relative">
            <h4 className="text-white font-bold text-lg mb-2">
              Your Brand Title
            </h4>
            <p className="text-white/80 text-sm mb-4">
              This is how your slides will look with these colors.
            </p>
            <button 
              className="px-4 py-2 rounded-full font-medium text-sm"
              style={{ 
                backgroundColor: colors.accent,
                color: isLightColor(colors.accent) ? '#1F2937' : '#FFFFFF'
              }}
            >
              Action Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper to determine if a color is light
function isLightColor(color) {
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5;
}
