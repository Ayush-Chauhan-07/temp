/**
 * Brand API service
 */

import { apiClient } from './api';

export const brandApi = {
  /**
   * Get user's brand
   */
  async getBrand(userId) {
    return apiClient.get('/brand', { userId });
  },

  /**
   * Create new brand (onboarding)
   */
  async createBrand(userId, brandData) {
    return apiClient.post('/brand', brandData, { userId });
  },

  /**
   * Update existing brand
   */
  async updateBrand(userId, brandData) {
    return apiClient.put('/brand', brandData, { userId });
  },

  /**
   * Upload logo
   */
  async uploadLogo(userId, file) {
    const formData = new FormData();
    formData.append('file', file);
    
    return apiClient.post('/brand/logo', formData, { userId });
  },

  /**
   * Import from Adobe Brand Kit
   */
  async importFromAdobe(userId, brandData) {
    return apiClient.post('/brand/import', {
      ...brandData,
      imported_from_adobe: true,
    }, { userId });
  },

  /**
   * Delete brand
   */
  async deleteBrand(userId) {
    return apiClient.delete('/brand', { userId });
  },
};

