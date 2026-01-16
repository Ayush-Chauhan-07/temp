/**
 * Content extraction and generation API service
 */

import { apiClient } from './api';

export const contentApi = {
  /**
   * Extract content from URL
   */
  async extractFromUrl(userId, url) {
    return apiClient.post('/extract', { url }, { userId });
  },

  /**
   * Generate carousel slides
   */
  async generateCarousel(userId, { extractedContent, templateType, tone, slideCount, contentDensity }) {
    return apiClient.post('/generate', {
      extracted_content: extractedContent,
      template_type: templateType,
      tone: tone,
      slide_count: slideCount,
      content_density: contentDensity || 'medium',
    }, { userId });
  },

  /**
   * Refine slide content
   */
  async refineSlide(userId, { slideId, currentContent, feedback, tone }) {
    return apiClient.post('/refine', {
      slide_id: slideId,
      current_content: currentContent,
      feedback: feedback,
      tone: tone,
    }, { userId });
  },
};

