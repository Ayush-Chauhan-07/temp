import React, { useRef, useState } from 'react';
import { Upload, X, Image, Move } from 'lucide-react';

const POSITIONS = [
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-right', label: 'Top Right' },
  { value: 'bottom-left', label: 'Bottom Left' },
  { value: 'bottom-right', label: 'Bottom Right' },
];

const SIZES = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

export default function LogoUploader({ logo, onChange }) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(logo.url);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a PNG, JPG, SVG, or WebP image');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange({ ...logo, url, file });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleRemove = () => {
    setPreview(null);
    onChange({ ...logo, url: null, file: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePositionChange = (position) => {
    onChange({ ...logo, position });
  };

  const handleSizeChange = (size) => {
    onChange({ ...logo, size });
  };

  return (
    <div className="space-y-6">
      {/* Upload area */}
      <div>
        <label className="block text-sm font-medium text-adobe-gray-700 mb-3">
          Upload Logo
        </label>
        
        {preview ? (
          <div className="relative">
            <div className="p-6 rounded-xl border-2 border-adobe-gray-200 bg-adobe-gray-50 flex items-center justify-center">
              <img
                src={preview}
                alt="Logo preview"
                className="max-h-32 max-w-full object-contain"
              />
            </div>
            <button
              onClick={handleRemove}
              className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`
              p-8 rounded-xl border-2 border-dashed cursor-pointer
              transition-all duration-200
              ${dragActive
                ? 'border-brand-primary bg-brand-primary/5'
                : 'border-adobe-gray-300 hover:border-adobe-gray-400 bg-adobe-gray-50'
              }
            `}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`
                p-3 rounded-full mb-3
                ${dragActive ? 'bg-brand-primary/10 text-brand-primary' : 'bg-adobe-gray-200 text-adobe-gray-500'}
              `}>
                <Upload className="w-6 h-6" />
              </div>
              <p className="font-medium text-adobe-gray-700">
                Drop your logo here or click to upload
              </p>
              <p className="text-sm text-adobe-gray-500 mt-1">
                PNG, JPG, SVG or WebP (max 5MB)
              </p>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/svg+xml,image/webp"
          onChange={(e) => handleFile(e.target.files[0])}
          className="hidden"
        />
      </div>

      {/* Position selector */}
      <div>
        <label className="block text-sm font-medium text-adobe-gray-700 mb-3">
          Logo Position
        </label>
        <div className="grid grid-cols-2 gap-2">
          {POSITIONS.map((pos) => (
            <button
              key={pos.value}
              onClick={() => handlePositionChange(pos.value)}
              className={`
                p-3 rounded-lg border-2 font-medium transition-all
                ${logo.position === pos.value
                  ? 'border-brand-primary bg-brand-primary/5 text-brand-primary'
                  : 'border-adobe-gray-200 hover:border-adobe-gray-300 text-adobe-gray-700'
                }
              `}
            >
              {pos.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size selector */}
      <div>
        <label className="block text-sm font-medium text-adobe-gray-700 mb-3">
          Logo Size
        </label>
        <div className="flex gap-2">
          {SIZES.map((size) => (
            <button
              key={size.value}
              onClick={() => handleSizeChange(size.value)}
              className={`
                flex-1 py-2 px-4 rounded-lg border-2 font-medium transition-all
                ${logo.size === size.value
                  ? 'border-brand-primary bg-brand-primary text-white'
                  : 'border-adobe-gray-200 hover:border-adobe-gray-300 text-adobe-gray-700'
                }
              `}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Skip option */}
      <p className="text-sm text-adobe-gray-500 text-center">
        Logo is optional. You can add it later in settings.
      </p>
    </div>
  );
}

