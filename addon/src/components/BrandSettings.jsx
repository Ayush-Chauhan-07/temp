import React, { useState } from 'react';
import { Save, ArrowLeft, Palette, Type, Image } from 'lucide-react';
import { useBrand } from '../context/BrandContext';
import Button from './common/Button';
import Card, { CardBody } from './common/Card';
import ColorPicker from './onboarding/ColorPicker';
import FontSelector from './onboarding/FontSelector';
import LogoUploader from './onboarding/LogoUploader';

const TABS = [
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'fonts', label: 'Fonts', icon: Type },
  { id: 'logo', label: 'Logo', icon: Image },
];

export default function BrandSettings({ onBack }) {
  const { brand, updateBrand } = useBrand();
  const [activeTab, setActiveTab] = useState('colors');
  const [localBrand, setLocalBrand] = useState(brand);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (field, value) => {
    setLocalBrand(prev => ({
      ...prev,
      [field]: value,
    }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateBrand(localBrand);
      setHasChanges(false);
    } finally {
      setSaving(false);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'colors':
        return (
          <ColorPicker
            colors={localBrand.colors}
            onChange={(colors) => handleChange('colors', colors)}
          />
        );
      case 'fonts':
        return (
          <FontSelector
            typography={localBrand.typography}
            onChange={(typography) => handleChange('typography', typography)}
          />
        );
      case 'logo':
        return (
          <LogoUploader
            logo={localBrand.logo}
            onChange={(logo) => handleChange('logo', logo)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-adobe-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-adobe-gray-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-adobe-gray-900">Brand Settings</h2>
          <p className="text-sm text-adobe-gray-500">Customize your brand appearance</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-adobe-gray-100 rounded-xl">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium text-sm transition-all
                ${activeTab === tab.id
                  ? 'bg-white text-adobe-gray-900 shadow-sm'
                  : 'text-adobe-gray-600 hover:text-adobe-gray-900'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <Card>
        <CardBody>
          {renderTabContent()}
        </CardBody>
      </Card>

      {/* Save button */}
      {hasChanges && (
        <div className="fixed bottom-4 left-4 right-4 animate-slide-up">
          <Button
            onClick={handleSave}
            loading={saving}
            className="w-full py-3 shadow-lg"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      )}
    </div>
  );
}

