/**
 * Adobe Express Document API integration
 * 
 * This module handles communication with the Document Sandbox
 * for creating carousel slides in Adobe Express.
 */

let sandboxProxy = null;
let isInitialized = false;

/**
 * Initialize the document sandbox connection
 */
export async function initDocumentSandbox(addOnUISdk) {
  if (isInitialized && sandboxProxy) {
    return sandboxProxy;
  }

  try {
    console.log('[DocumentAPI] Initializing document sandbox...');
    const { runtime } = addOnUISdk.instance;
    sandboxProxy = await runtime.apiProxy("documentSandbox");
    isInitialized = true;
    console.log('[DocumentAPI] Document sandbox initialized successfully');
    return sandboxProxy;
  } catch (error) {
    console.error('[DocumentAPI] Failed to initialize document sandbox:', error);
    throw error;
  }
}

/**
 * Get the sandbox proxy (must be initialized first)
 */
export function getSandboxProxy() {
  if (!sandboxProxy) {
    console.warn('[DocumentAPI] Sandbox proxy not initialized. Call initDocumentSandbox first.');
  }
  return sandboxProxy;
}

/**
 * Check if Document API is available
 */
export function isDocumentApiAvailable() {
  return isInitialized && sandboxProxy !== null;
}

/**
 * Create a complete carousel in Adobe Express
 * @param {Array} slides - Array of slide objects
 * @param {Object} brand - Brand settings object
 * @returns {Promise<Object>} Result with success status
 */
export async function createCarousel(slides, brand) {
  if (!sandboxProxy) {
    console.error('[DocumentAPI] Sandbox not initialized');
    return { success: false, error: 'Sandbox not initialized' };
  }

  try {
    console.log('[DocumentAPI] Creating carousel with', slides.length, 'slides');
    
    // Format slides for the sandbox
    const formattedSlides = slides.map(slide => ({
      type: slide.type || 'content',
      headline: slide.headline || '',
      body: slide.body || '',
      bullets: slide.bullets || [],
      list_items: slide.list_items || [],
      list_intro: slide.list_intro || '',
      tips: slide.tips || [],
      stat_value: slide.stat_value || '',
      source: slide.source || '',
      cta_text: slide.cta_text || 'Learn More',
      benefits: slide.benefits || [],
      image_keywords: slide.image_keywords || [],
    }));

    // Format brand for the sandbox
    const formattedBrand = {
      colors: {
        primary: brand?.colors?.primary || '#6366f1',
        secondary: brand?.colors?.secondary || '#a855f7',
        accent: brand?.colors?.accent || '#22d3ee',
        text: brand?.colors?.text || '#ffffff',
        background: brand?.colors?.background || '#1e1b4b',
      },
      typography: {
        headingFont: brand?.typography?.headingFont || 'Inter',
        bodyFont: brand?.typography?.bodyFont || 'Inter',
      },
      theme: brand?.theme || 'modern',
    };

    const result = await sandboxProxy.createCarousel(formattedSlides, formattedBrand);
    console.log('[DocumentAPI] Carousel creation result:', result);
    return result;
  } catch (error) {
    console.error('[DocumentAPI] Error creating carousel:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Create a single slide on the current page
 * @param {Object} slide - Slide object
 * @param {Object} brand - Brand settings
 * @returns {Promise<Object>} Result with success status
 */
export async function createSingleSlide(slide, brand) {
  if (!sandboxProxy) {
    console.error('[DocumentAPI] Sandbox not initialized');
    return { success: false, error: 'Sandbox not initialized' };
  }

  try {
    const formattedBrand = {
      colors: {
        primary: brand?.colors?.primary || '#6366f1',
        secondary: brand?.colors?.secondary || '#a855f7',
        accent: brand?.colors?.accent || '#22d3ee',
        text: brand?.colors?.text || '#ffffff',
      },
    };

    return await sandboxProxy.createSingleSlide(slide, formattedBrand);
  } catch (error) {
    console.error('[DocumentAPI] Error creating slide:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Add a new page with slide content
 * @param {Object} slide - Slide object
 * @param {Object} brand - Brand settings
 * @returns {Promise<Object>} Result with success status and page ID
 */
export async function addPage(slide, brand) {
  if (!sandboxProxy) {
    console.error('[DocumentAPI] Sandbox not initialized');
    return { success: false, error: 'Sandbox not initialized' };
  }

  try {
    const formattedBrand = {
      colors: {
        primary: brand?.colors?.primary || '#6366f1',
        secondary: brand?.colors?.secondary || '#a855f7',
        accent: brand?.colors?.accent || '#22d3ee',
        text: brand?.colors?.text || '#ffffff',
      },
    };

    return await sandboxProxy.addPage(slide, formattedBrand);
  } catch (error) {
    console.error('[DocumentAPI] Error adding page:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get current document information
 * @returns {Promise<Object>} Document info
 */
export async function getDocumentInfo() {
  if (!sandboxProxy) {
    return { error: 'Sandbox not initialized' };
  }

  try {
    return await sandboxProxy.getDocumentInfo();
  } catch (error) {
    console.error('[DocumentAPI] Error getting document info:', error);
    return { error: error.message };
  }
}

/**
 * Export carousel data as JSON (for debugging or manual import)
 */
export function exportCarouselData(carousel, brand) {
  return {
    carousel,
    brand,
    exportedAt: new Date().toISOString(),
    version: '1.0.0',
  };
}
