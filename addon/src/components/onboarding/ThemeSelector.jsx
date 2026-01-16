import React from 'react';
import { Sparkles, Building2, Zap, Minimize2, Briefcase } from 'lucide-react';

const THEMES = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Bold gradients, rounded elements, vibrant accents',
    icon: Sparkles,
    preview: {
      gradient: 'from-blue-500 via-purple-500 to-pink-500',
      shape: 'rounded-2xl',
      accent: '#FBBF24',
    },
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Elegant typography, subtle colors, timeless appeal',
    icon: Building2,
    preview: {
      gradient: 'from-stone-700 to-stone-900',
      shape: 'rounded-lg',
      accent: '#D4AF37',
    },
  },
  {
    id: 'vibrant',
    name: 'Vibrant',
    description: 'Eye-catching colors, dynamic shapes, high energy',
    icon: Zap,
    preview: {
      gradient: 'from-pink-500 via-red-500 to-orange-400',
      shape: 'rounded-3xl',
      accent: '#22D3EE',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean design, ample whitespace, focused content',
    icon: Minimize2,
    preview: {
      gradient: 'from-gray-800 to-gray-900',
      shape: 'rounded-xl',
      accent: '#FFFFFF',
    },
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Professional look, structured layouts, trustworthy',
    icon: Briefcase,
    preview: {
      gradient: 'from-slate-700 to-blue-900',
      shape: 'rounded-lg',
      accent: '#38BDF8',
    },
  },
];

export default function ThemeSelector({ value, onChange }) {
  return (
    <div className="space-y-4">
      {THEMES.map((theme, index) => {
        const Icon = theme.icon;
        const isSelected = value === theme.id;

        return (
          <button
            key={theme.id}
            onClick={() => onChange(theme.id)}
            className={`
              w-full relative flex gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-300
              hover:shadow-lg group
              ${isSelected
                ? 'border-brand-primary bg-brand-primary/5 shadow-md'
                : 'border-adobe-gray-200 hover:border-adobe-gray-300'
              }
            `}
            style={{
              animationDelay: `${index * 50}ms`,
            }}
          >
            {/* Mini slide preview */}
            <div className={`
              relative w-24 h-24 flex-shrink-0 overflow-hidden ${theme.preview.shape}
              bg-gradient-to-br ${theme.preview.gradient}
            `}>
              {/* Simulated slide content */}
              <div className="absolute inset-0 p-2 flex flex-col justify-center items-center">
                <div className="w-12 h-1.5 bg-white/90 rounded-full mb-1" />
                <div className="w-8 h-1 bg-white/60 rounded-full mb-2" />
                <div 
                  className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: theme.preview.accent }}
                >
                  <Icon className="w-3 h-3 text-gray-900" />
                </div>
              </div>
              
              {/* Decorative elements based on theme */}
              {theme.id === 'modern' && (
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-white/20" />
              )}
              {theme.id === 'vibrant' && (
                <>
                  <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/40" />
                  <div className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-white/30" />
                </>
              )}
              {theme.id === 'minimal' && (
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white/50" />
              )}
              {theme.id === 'corporate' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30" />
              )}
            </div>

            {/* Theme info */}
            <div className="flex-1 py-1">
              <div className="flex items-center gap-2 mb-1">
                <div className={`
                  p-1.5 rounded-lg transition-colors
                  ${isSelected ? 'bg-brand-primary text-white' : 'bg-adobe-gray-100 text-adobe-gray-600 group-hover:bg-adobe-gray-200'}
                `}>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className={`
                  font-semibold text-lg
                  ${isSelected ? 'text-brand-primary' : 'text-adobe-gray-900'}
                `}>
                  {theme.name}
                </h3>
              </div>
              <p className="text-sm text-adobe-gray-500 leading-relaxed">
                {theme.description}
              </p>
            </div>

            {/* Selected indicator */}
            {isSelected && (
              <div className="absolute top-3 right-3 w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
