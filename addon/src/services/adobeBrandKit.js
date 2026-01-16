/**
 * Adobe Brand Kit API integration
 * 
 * This module handles fetching brand assets from Adobe Express Brand Kit
 * and converting them to our backend format.
 */

/**
 * Fetch brand kit from Adobe Express
 * This uses the Adobe Express Add-on SDK to access brand kit data
 */
export async function fetchAdobeBrandKit() {
  try {
    // Check if we're running in Adobe Express context
    if (typeof window !== 'undefined' && window.addOnUISdk) {
      const { app } = window.addOnUISdk;
      
      // Get brand kit data from Adobe Express
      const brandKit = await app.getBrandKit();
      
      if (brandKit) {
        return convertAdobeBrandToBackend(brandKit);
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching Adobe Brand Kit:', error);
    return null;
  }
}

/**
 * Convert Adobe Brand Kit format to our backend format
 */
export function convertAdobeBrandToBackend(adobeBrand) {
  const converted = {
    brand_name: adobeBrand.name || 'My Brand',
    colors: {
      primary: adobeBrand.colors?.[0] || '#2563EB',
      secondary: adobeBrand.colors?.[1] || '#1E40AF',
      accent: adobeBrand.colors?.[2] || '#F59E0B',
      background: '#FFFFFF',
      text: '#1F2937',
      text_light: '#6B7280',
    },
    typography: {
      heading_font: adobeBrand.fonts?.heading || 'Montserrat',
      heading_weight: '700',
      body_font: adobeBrand.fonts?.body || 'Open Sans',
      body_weight: '400',
      heading_size: 'large',
      body_size: 'medium',
    },
    logo: {
      url: adobeBrand.logos?.[0]?.url || null,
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
    imported_from_adobe: true,
  };

  return converted;
}

/**
 * Check if Adobe Brand Kit is available
 */
export function isAdobeBrandKitAvailable() {
  return typeof window !== 'undefined' && window.addOnUISdk !== undefined;
}

