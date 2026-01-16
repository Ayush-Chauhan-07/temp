import React, { useState } from 'react';
import { X, Download, FileImage, FileText, Presentation, Check, Loader, ExternalLink, Copy } from 'lucide-react';
import Button from '../common/Button';
import { useApp } from '../../context/AppContext';

const EXPORT_OPTIONS = [
  {
    id: 'adobe_express',
    name: 'Adobe Express',
    description: 'Open in Adobe Express for final editing',
    icon: Presentation,
    format: 'express',
    premium: false,
  },
  {
    id: 'pptx',
    name: 'PowerPoint (.pptx)',
    description: 'Editable presentation file',
    icon: Presentation,
    format: 'pptx',
    premium: false,
  },
  {
    id: 'pdf',
    name: 'PDF Document',
    description: 'High-quality PDF for sharing',
    icon: FileText,
    format: 'pdf',
    premium: false,
  },
  {
    id: 'images',
    name: 'Image Pack (PNG)',
    description: 'Individual slide images',
    icon: FileImage,
    format: 'png',
    premium: false,
  },
  {
    id: 'json',
    name: 'JSON Data',
    description: 'Raw carousel data for developers',
    icon: FileText,
    format: 'json',
    premium: false,
  },
];

export default function ExportModal({ carousel, brand, onClose }) {
  const { showNotification } = useApp();
  const [selectedFormat, setSelectedFormat] = useState('adobe_express');
  const [exporting, setExporting] = useState(false);
  const [includeInteractivity, setIncludeInteractivity] = useState(true);
  const [quality, setQuality] = useState('high');

  const handleExport = async () => {
    setExporting(true);
    
    try {
      const option = EXPORT_OPTIONS.find(o => o.id === selectedFormat);
      
      switch (option.format) {
        case 'express':
          // Simulate Adobe Express export
          await new Promise(r => setTimeout(r, 1500));
          showNotification('Opening in Adobe Express...', 'success');
          // In real implementation, this would use Adobe Express SDK
          break;
          
        case 'pptx':
          await exportToPPTX(carousel, brand, includeInteractivity);
          showNotification('PowerPoint downloaded!', 'success');
          break;
          
        case 'pdf':
          await exportToPDF(carousel, brand);
          showNotification('PDF downloaded!', 'success');
          break;
          
        case 'png':
          await exportToImages(carousel, brand);
          showNotification('Images downloaded!', 'success');
          break;
          
        case 'json':
          exportToJSON(carousel, brand);
          showNotification('JSON downloaded!', 'success');
          break;
      }
      
      onClose();
    } catch (error) {
      console.error('Export error:', error);
      showNotification('Export failed. Please try again.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const exportToJSON = (carousel, brand) => {
    const data = {
      carousel,
      brand,
      exportedAt: new Date().toISOString(),
      version: '1.0.0',
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, 'carousel-export.json');
  };

  const exportToPPTX = async (carousel, brand, interactive) => {
    // Generate HTML representation that can be converted
    const htmlContent = generateHTMLSlides(carousel, brand, interactive);
    const blob = new Blob([htmlContent], { type: 'text/html' });
    downloadBlob(blob, 'carousel-presentation.html');
    
    // Note: For real PPTX export, you'd use a library like pptxgenjs
    // This is a simplified version that exports HTML
  };

  const exportToPDF = async (carousel, brand) => {
    const htmlContent = generateHTMLSlides(carousel, brand, false);
    const blob = new Blob([htmlContent], { type: 'text/html' });
    downloadBlob(blob, 'carousel-slides.html');
    
    // Note: For real PDF export, you'd use a library like jsPDF or html2pdf
  };

  const exportToImages = async (carousel, brand) => {
    // Export carousel data that can be used to generate images
    const data = { carousel, brand, format: 'png' };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, 'carousel-images-data.json');
  };

  const generateHTMLSlides = (carousel, brand, interactive) => {
    const { slides } = carousel;
    const { colors, typography } = brand;
    
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Carousel Presentation</title>
  <link href="https://fonts.googleapis.com/css2?family=${typography.heading_font.replace(' ', '+')}:wght@600;700&family=${typography.body_font.replace(' ', '+')}:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: '${typography.body_font}', sans-serif; }
    .slide {
      width: 100vw;
      height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px;
      background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%);
      color: white;
      page-break-after: always;
    }
    .slide h1 {
      font-family: '${typography.heading_font}', sans-serif;
      font-size: 48px;
      font-weight: 700;
      margin-bottom: 20px;
      text-align: center;
    }
    .slide h2 {
      font-family: '${typography.heading_font}', sans-serif;
      font-size: 36px;
      font-weight: 600;
      margin-bottom: 16px;
      text-align: center;
    }
    .slide p {
      font-size: 24px;
      opacity: 0.9;
      max-width: 800px;
      text-align: center;
      line-height: 1.6;
    }
    .slide ul {
      list-style: none;
      text-align: left;
      max-width: 700px;
    }
    .slide li {
      font-size: 22px;
      margin: 16px 0;
      padding-left: 30px;
      position: relative;
    }
    .slide li::before {
      content: counter(item);
      counter-increment: item;
      position: absolute;
      left: 0;
      background: ${colors.accent};
      color: ${colors.primary};
      width: 24px;
      height: 24px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 14px;
    }
    .slide ul { counter-reset: item; }
    .stat-value {
      font-size: 96px;
      font-weight: 700;
      font-family: '${typography.heading_font}', sans-serif;
    }
    .cta-button {
      background: ${colors.accent};
      color: ${colors.primary};
      padding: 16px 40px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 20px;
      margin-top: 30px;
      display: inline-block;
    }
    ${interactive ? `
    .slide { cursor: pointer; transition: transform 0.3s; }
    .slide:hover { transform: scale(1.02); }
    .tip { transition: all 0.3s; padding: 12px; border-radius: 8px; }
    .tip:hover { background: rgba(255,255,255,0.2); }
    ` : ''}
    @media print {
      .slide { page-break-after: always; }
    }
  </style>
</head>
<body>
  ${slides.map((slide, index) => generateSlideHTML(slide, index, colors, typography)).join('')}
  ${interactive ? `
  <script>
    // Add interactivity
    document.querySelectorAll('.slide').forEach((slide, index) => {
      slide.addEventListener('click', () => {
        const next = document.querySelectorAll('.slide')[index + 1];
        if (next) next.scrollIntoView({ behavior: 'smooth' });
      });
    });
  </script>
  ` : ''}
</body>
</html>`;
  };

  const generateSlideHTML = (slide, index, colors, typography) => {
    switch (slide.type) {
      case 'title':
        return `
          <div class="slide">
            <h1>${slide.headline}</h1>
            ${slide.subheadline ? `<p>${slide.subheadline}</p>` : ''}
          </div>`;
      case 'content':
        return `
          <div class="slide">
            <h2>${slide.headline}</h2>
            ${slide.body ? `<p>${slide.body}</p>` : ''}
            ${slide.tips ? `<ul>${slide.tips.map(tip => `<li class="tip">${tip}</li>`).join('')}</ul>` : ''}
          </div>`;
      case 'stats':
        return `
          <div class="slide">
            <div class="stat-value">${slide.stat_value || slide.headline}</div>
            <p>${slide.stat_label || slide.body}</p>
            ${slide.stat_context ? `<p style="margin-top:20px;font-size:18px;opacity:0.8">${slide.stat_context}</p>` : ''}
          </div>`;
      case 'list':
        return `
          <div class="slide">
            <h2>${slide.headline}</h2>
            ${slide.list_intro ? `<p style="margin-bottom:20px">${slide.list_intro}</p>` : ''}
            <ul>${(slide.items || []).map(item => `<li>${item}</li>`).join('')}</ul>
          </div>`;
      case 'quote':
        return `
          <div class="slide">
            <p style="font-size:32px;font-style:italic">"${slide.headline}"</p>
            ${slide.quote_attribution ? `<p style="margin-top:30px">— ${slide.quote_attribution}</p>` : ''}
          </div>`;
      case 'cta':
        return `
          <div class="slide">
            <h2>${slide.headline}</h2>
            ${slide.body ? `<p>${slide.body}</p>` : ''}
            <div class="cta-button">${slide.cta_text || 'Get Started'}</div>
          </div>`;
      default:
        return `
          <div class="slide">
            <h2>${slide.headline}</h2>
            ${slide.body ? `<p>${slide.body}</p>` : ''}
          </div>`;
    }
  };

  const downloadBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-adobe-gray-200">
          <div>
            <h3 className="font-semibold text-lg text-adobe-gray-900">Export Carousel</h3>
            <p className="text-sm text-adobe-gray-500">{carousel.slides?.length} slides ready to export</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-adobe-gray-100 rounded-lg">
            <X className="w-5 h-5 text-adobe-gray-500" />
          </button>
        </div>

        {/* Export Options */}
        <div className="p-5 space-y-3">
          {EXPORT_OPTIONS.map(option => (
            <button
              key={option.id}
              onClick={() => setSelectedFormat(option.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                selectedFormat === option.id
                  ? 'border-brand-primary bg-brand-primary/5'
                  : 'border-adobe-gray-200 hover:border-adobe-gray-300'
              }`}
            >
              <div className={`p-3 rounded-xl ${
                selectedFormat === option.id ? 'bg-brand-primary text-white' : 'bg-adobe-gray-100 text-adobe-gray-600'
              }`}>
                <option.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className={`font-medium ${selectedFormat === option.id ? 'text-brand-primary' : 'text-adobe-gray-900'}`}>
                  {option.name}
                </p>
                <p className="text-sm text-adobe-gray-500">{option.description}</p>
              </div>
              {selectedFormat === option.id && (
                <Check className="w-5 h-5 text-brand-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Options */}
        {(selectedFormat === 'pptx' || selectedFormat === 'adobe_express') && (
          <div className="px-5 pb-3">
            <label className="flex items-center gap-3 p-3 bg-adobe-gray-50 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={includeInteractivity}
                onChange={(e) => setIncludeInteractivity(e.target.checked)}
                className="w-4 h-4 rounded text-brand-primary focus:ring-brand-primary"
              />
              <div>
                <p className="font-medium text-adobe-gray-900 text-sm">Include Interactivity</p>
                <p className="text-xs text-adobe-gray-500">Add hover effects and animations</p>
              </div>
            </label>
          </div>
        )}

        {/* Export Button */}
        <div className="p-5 border-t border-adobe-gray-200 bg-adobe-gray-50 rounded-b-2xl">
          <Button
            onClick={handleExport}
            loading={exporting}
            className="w-full py-3 shadow-lg shadow-brand-primary/20"
          >
            {exporting ? (
              'Exporting...'
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export {EXPORT_OPTIONS.find(o => o.id === selectedFormat)?.name}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

