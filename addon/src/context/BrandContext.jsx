import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useApp } from './AppContext';
import { brandApi } from '../services/brandApi';

const BrandContext = createContext(null);

const DEFAULT_BRAND = {
  brand_name: 'My Brand',
  colors: {
    primary: '#2563EB',
    secondary: '#1E40AF',
    accent: '#F59E0B',
    background: '#FFFFFF',
    text: '#1F2937',
    text_light: '#6B7280',
  },
  typography: {
    heading_font: 'Montserrat',
    heading_weight: '700',
    body_font: 'Open Sans',
    body_weight: '400',
    heading_size: 'large',
    body_size: 'medium',
  },
  logo: {
    url: null,
    position: 'top-left',
    size: 'medium',
  },
  style: {
    theme: 'modern',
    corner_radius: 'rounded',
    shadow_style: 'subtle',
    default_tone: 'professional',
    default_slide_count: 7,
  },
};

export function BrandProvider({ children }) {
  const { userId, setCurrentView, showNotification, setIsLoading } = useApp();
  const [brand, setBrand] = useState(null);
  const [isNewUser, setIsNewUser] = useState(true);

  // Fetch brand on mount
  useEffect(() => {
    if (userId) {
      fetchBrand();
    }
  }, [userId]);

  // Apply brand CSS variables when brand changes
  useEffect(() => {
    if (brand) {
      applyBrandStyles(brand);
    }
  }, [brand]);

  const fetchBrand = async () => {
    setIsLoading(true);
    try {
      const response = await brandApi.getBrand(userId);
      if (response.brand) {
        setBrand(response.brand);
        setIsNewUser(false);
        setCurrentView('main');
      } else {
        setIsNewUser(true);
        setCurrentView('onboarding');
      }
    } catch (error) {
      console.error('Error fetching brand:', error);
      setIsNewUser(true);
      setCurrentView('onboarding');
    } finally {
      setIsLoading(false);
    }
  };

  const saveBrand = async (brandData) => {
    setIsLoading(true);
    try {
      const response = await brandApi.createBrand(userId, brandData);
      setBrand(response.brand);
      setIsNewUser(false);
      setCurrentView('main');
      showNotification('Brand saved successfully!', 'success');
      return true;
    } catch (error) {
      console.error('Error saving brand:', error);
      showNotification('Failed to save brand', 'error');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateBrand = async (brandData) => {
    setIsLoading(true);
    try {
      const response = await brandApi.updateBrand(userId, brandData);
      setBrand(response.brand);
      showNotification('Brand updated successfully!', 'success');
      return true;
    } catch (error) {
      console.error('Error updating brand:', error);
      showNotification('Failed to update brand', 'error');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const uploadLogo = async (file) => {
    setIsLoading(true);
    try {
      const response = await brandApi.uploadLogo(userId, file);
      setBrand(response.brand);
      showNotification('Logo uploaded successfully!', 'success');
      return response.logo_url;
    } catch (error) {
      console.error('Error uploading logo:', error);
      showNotification('Failed to upload logo', 'error');
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const importFromAdobe = async (adobeBrandData) => {
    setIsLoading(true);
    try {
      const response = await brandApi.importFromAdobe(userId, adobeBrandData);
      setBrand(response.brand);
      setIsNewUser(false);
      setCurrentView('main');
      showNotification('Brand imported from Adobe successfully!', 'success');
      return true;
    } catch (error) {
      console.error('Error importing brand:', error);
      showNotification('Failed to import brand', 'error');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const applyBrandStyles = (brandData) => {
    const root = document.documentElement;
    const colors = brandData.colors || {};
    const typography = brandData.typography || {};

    // Apply colors
    if (colors.primary) root.style.setProperty('--brand-primary', colors.primary);
    if (colors.secondary) root.style.setProperty('--brand-secondary', colors.secondary);
    if (colors.accent) root.style.setProperty('--brand-accent', colors.accent);
    if (colors.background) root.style.setProperty('--brand-background', colors.background);
    if (colors.text) root.style.setProperty('--brand-text', colors.text);
    if (colors.text_light) root.style.setProperty('--brand-text-light', colors.text_light);

    // Apply typography
    if (typography.heading_font) root.style.setProperty('--brand-heading-font', `"${typography.heading_font}"`);
    if (typography.body_font) root.style.setProperty('--brand-body-font', `"${typography.body_font}"`);
  };

  const value = {
    brand,
    setBrand,
    isNewUser,
    defaultBrand: DEFAULT_BRAND,
    fetchBrand,
    saveBrand,
    updateBrand,
    uploadLogo,
    importFromAdobe,
  };

  return <BrandContext.Provider value={value}>{children}</BrandContext.Provider>;
}

export function useBrand() {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
}

