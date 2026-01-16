import React from 'react';
import { FileText, Quote, BarChart3, Target, ArrowRight, ExternalLink, CheckCircle, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import Card, { CardBody } from '../common/Card';

export default function ContentPreview({ content, onProceed, onBack }) {
  if (!content) return null;

  const { title, summary, key_points, quotes, statistics, call_to_action, source_url, word_count } = content;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Success header */}
      <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
        <div className="p-2 bg-green-500 rounded-full">
          <CheckCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-semibold text-green-800">Content Extracted Successfully</p>
          <p className="text-sm text-green-600">Found {key_points?.length || 0} key points to transform</p>
        </div>
      </div>

      {/* Title and source with gradient */}
      <div className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary via-brand-secondary to-brand-primary" />
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="relative p-6">
          <h2 className="font-bold text-2xl text-white mb-3 leading-tight">{title}</h2>
          <div className="flex items-center gap-4 text-white/80">
            <a
              href={source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm hover:text-white transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              View original
            </a>
            {word_count > 0 && (
              <span className="text-sm">~{word_count.toLocaleString()} words</span>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <Card>
        <CardBody>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-xl">
              <FileText className="w-5 h-5 text-brand-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-adobe-gray-900 mb-2">Summary</h3>
              <p className="text-adobe-gray-600 leading-relaxed">{summary}</p>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Key Points */}
      {key_points && key_points.length > 0 && (
        <Card>
          <CardBody>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-adobe-gray-900 mb-3">
                  Key Points
                  <span className="ml-2 text-sm font-normal text-adobe-gray-500">
                    ({key_points.length} found)
                  </span>
                </h3>
                <ul className="space-y-3">
                  {key_points.slice(0, 6).map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </span>
                      <span className="text-adobe-gray-600 pt-0.5">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      {/* Statistics */}
      {statistics && statistics.length > 0 && (
        <Card>
          <CardBody>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl">
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-adobe-gray-900 mb-3">Statistics & Numbers</h3>
                <div className="flex flex-wrap gap-2">
                  {statistics.slice(0, 5).map((stat, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium border border-purple-100"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      {/* Quotes */}
      {quotes && quotes.length > 0 && (
        <Card>
          <CardBody>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl">
                <Quote className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-adobe-gray-900 mb-3">Notable Quotes</h3>
                <div className="space-y-3">
                  {quotes.slice(0, 2).map((quote, index) => (
                    <blockquote
                      key={index}
                      className="text-adobe-gray-600 italic pl-4 border-l-3 border-orange-300 py-1"
                    >
                      "{quote}"
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      )}

      {/* CTA suggestion */}
      {call_to_action && (
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-brand-accent/10 to-brand-accent/5 border border-brand-accent/30 rounded-xl">
          <Sparkles className="w-5 h-5 text-brand-accent" />
          <div>
            <p className="text-sm font-medium text-adobe-gray-900">Suggested Call-to-Action</p>
            <p className="text-sm text-adobe-gray-600">{call_to_action}</p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4 sticky bottom-0 bg-adobe-gray-50 pb-2">
        <Button variant="secondary" onClick={onBack} className="flex-1">
          Try Another URL
        </Button>
        <Button onClick={onProceed} className="flex-1 shadow-lg shadow-brand-primary/20">
          Continue to Design
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
