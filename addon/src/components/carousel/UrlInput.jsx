import React, { useState } from 'react';
import { Link, Sparkles, ArrowRight, AlertCircle, Globe, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { contentApi } from '../../services/contentApi';
import Button from '../common/Button';
import Loader from '../common/Loader';

export default function UrlInput({ onContentExtracted }) {
  const { userId, showNotification } = useApp();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateUrl = (value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!validateUrl(url)) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);

    try {
      const response = await contentApi.extractFromUrl(userId, url);
      
      if (response.success && response.extracted_content) {
        onContentExtracted(response.extracted_content);
        showNotification('Content extracted successfully!', 'success');
      } else {
        setError('Failed to extract content from this URL');
      }
    } catch (err) {
      console.error('Extraction error:', err);
      setError(err.message || 'Failed to extract content. Please try another URL.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      {/* Hero section with gradient */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-3xl blur-xl opacity-30 scale-110" />
          <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-3xl mb-4 shadow-xl">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-adobe-gray-900 mb-3">
          Create Amazing Carousels
        </h2>
        <p className="text-adobe-gray-600 text-lg">
          Paste an article URL and let AI transform it into engaging slides
        </p>
      </div>

      {/* Input form with enhanced styling */}
      <form onSubmit={handleSubmit} className="space-y-4 animate-slide-up">
        <div className="relative group">
          {/* Glow effect on focus */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl opacity-0 group-focus-within:opacity-20 blur transition-opacity duration-300" />
          
          <div className="relative flex items-center">
            <div className="absolute left-4 text-adobe-gray-400 group-focus-within:text-brand-primary transition-colors">
              <Globe className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError('');
              }}
              placeholder="https://example.com/blog/your-article"
              className={`
                w-full pl-12 pr-4 py-4 rounded-xl border-2 bg-white text-adobe-gray-900
                placeholder-adobe-gray-400 transition-all duration-200 text-lg
                focus:outline-none focus:ring-4 focus:ring-brand-primary/20 focus:border-brand-primary
                ${error ? 'border-red-500' : 'border-adobe-gray-200'}
              `}
              disabled={loading}
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-500 text-sm animate-fade-in p-3 bg-red-50 rounded-lg">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <Button
          type="submit"
          className="w-full py-4 text-lg shadow-lg shadow-brand-primary/25 hover:shadow-xl hover:shadow-brand-primary/30 transition-shadow"
          loading={loading}
          disabled={!url.trim()}
        >
          {loading ? (
            'Analyzing Content...'
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Extract & Transform
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </Button>
      </form>

      {/* Loading state with animation */}
      {loading && (
        <div className="mt-8 animate-fade-in">
          <div className="relative">
            {/* Progress bar animation */}
            <div className="h-1 bg-adobe-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full animate-pulse-subtle w-2/3" />
            </div>
            
            <div className="flex items-center justify-center gap-3 mt-4">
              <Loader size="sm" />
              <span className="text-sm text-adobe-gray-600">
                Extracting key insights from your article...
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tips section with cards */}
      <div className="mt-10 animate-slide-up animate-delay-200">
        <h3 className="font-semibold text-adobe-gray-900 mb-4 text-center">Works best with</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: '📝', label: 'Blog Posts' },
            { icon: '📰', label: 'Articles' },
            { icon: '📚', label: 'How-To Guides' },
          ].map((item, index) => (
            <div 
              key={index}
              className="flex flex-col items-center p-4 bg-adobe-gray-50 rounded-xl border border-adobe-gray-100"
            >
              <span className="text-2xl mb-2">{item.icon}</span>
              <span className="text-sm text-adobe-gray-600 text-center">{item.label}</span>
            </div>
          ))}
        </div>
        
        <p className="text-xs text-adobe-gray-400 text-center mt-4">
          Avoid paywalled or login-required pages for best results
        </p>
      </div>
    </div>
  );
}
