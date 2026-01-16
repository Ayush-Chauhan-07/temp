import React, { useState, useRef } from 'react';
import { Upload, Image, X, Search, Check, ExternalLink } from 'lucide-react';
import Button from '../common/Button';
import { STOCK_IMAGES, getStockImage } from '../../services/imageApi';

// Curated image categories for quick selection
const IMAGE_CATEGORIES = [
  { id: 'business', label: 'Business', emoji: '💼' },
  { id: 'technology', label: 'Technology', emoji: '💻' },
  { id: 'team', label: 'Team', emoji: '👥' },
  { id: 'success', label: 'Success', emoji: '🎯' },
  { id: 'innovation', label: 'Innovation', emoji: '💡' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'abstract', label: 'Abstract', emoji: '🎨' },
];

export default function ImageSelector({ slideIndex, currentImage, onImageSelect, onClose }) {
  const [activeTab, setActiveTab] = useState('stock'); // stock, upload, url
  const [selectedCategory, setSelectedCategory] = useState('business');
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState([]);
  const fileInputRef = useRef(null);

  const stockImages = STOCK_IMAGES[selectedCategory] || STOCK_IMAGES['default'];

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        setUploadedImages(prev => [...prev, { url, name: file.name }]);
      }
    });
  };

  const handleUrlSubmit = () => {
    if (imageUrl.trim()) {
      onImageSelect(imageUrl);
      onClose();
    }
  };

  const handleSelectImage = (url) => {
    onImageSelect(url);
    onClose();
  };

  const handleRemoveImage = () => {
    onImageSelect(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-adobe-gray-200">
          <div>
            <h3 className="font-semibold text-adobe-gray-900">Select Image for Slide {slideIndex + 1}</h3>
            <p className="text-sm text-adobe-gray-500">Choose a background image for your slide</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-adobe-gray-100 rounded-lg">
            <X className="w-5 h-5 text-adobe-gray-500" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-adobe-gray-200">
          {[
            { id: 'stock', label: 'Stock Images', icon: Image },
            { id: 'upload', label: 'Upload', icon: Upload },
            { id: 'url', label: 'Image URL', icon: ExternalLink },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-brand-primary border-b-2 border-brand-primary'
                  : 'text-adobe-gray-500 hover:text-adobe-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto" style={{ maxHeight: '400px' }}>
          {activeTab === 'stock' && (
            <div className="space-y-4">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {IMAGE_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-brand-primary text-white'
                        : 'bg-adobe-gray-100 text-adobe-gray-700 hover:bg-adobe-gray-200'
                    }`}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                ))}
              </div>

              {/* Image Grid */}
              <div className="grid grid-cols-3 gap-3">
                {stockImages.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectImage(url)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all hover:scale-105 ${
                      currentImage === url ? 'border-brand-primary ring-2 ring-brand-primary/30' : 'border-transparent'
                    }`}
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    {currentImage === url && (
                      <div className="absolute inset-0 bg-brand-primary/30 flex items-center justify-center">
                        <Check className="w-8 h-8 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="space-y-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-adobe-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-brand-primary hover:bg-brand-primary/5 transition-colors"
              >
                <Upload className="w-10 h-10 text-adobe-gray-400 mx-auto mb-3" />
                <p className="font-medium text-adobe-gray-700">Click to upload images</p>
                <p className="text-sm text-adobe-gray-500 mt-1">PNG, JPG, WebP up to 10MB</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />

              {/* Uploaded Images */}
              {uploadedImages.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {uploadedImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectImage(img.url)}
                      className="relative aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-brand-primary transition-all"
                    >
                      <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'url' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-adobe-gray-700 mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 rounded-xl border border-adobe-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent"
                />
              </div>

              {imageUrl && (
                <div className="aspect-video rounded-xl overflow-hidden border border-adobe-gray-200">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                </div>
              )}

              <Button onClick={handleUrlSubmit} disabled={!imageUrl.trim()} className="w-full">
                Use This Image
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-adobe-gray-200 bg-adobe-gray-50 flex justify-between">
          {currentImage && (
            <Button variant="ghost" onClick={handleRemoveImage} className="text-red-500">
              Remove Image
            </Button>
          )}
          <Button variant="secondary" onClick={onClose} className="ml-auto">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

