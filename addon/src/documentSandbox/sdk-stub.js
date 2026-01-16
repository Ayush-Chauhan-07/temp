/**
 * Stub for add-on-sdk-document-sandbox
 * This is only used for local development/bundling.
 * In Adobe Express, the real SDK is provided by the runtime.
 */

// Check if we're in Adobe Express (real SDK available)
const isAdobeExpress = typeof window !== 'undefined' && 
  typeof window.addOnSandboxSdk !== 'undefined';

const mockRuntime = {
  type: 'documentSandbox',
  exposeApi: (api) => {
    console.log('[SDK Stub] exposeApi called with:', Object.keys(api));
    // Store the API for potential use
    if (typeof window !== 'undefined') {
      window.__sandboxApi = api;
    }
  },
  apiProxy: async (runtimeType) => {
    console.log('[SDK Stub] apiProxy called for:', runtimeType);
    return {};
  }
};

const mockAddOn = {
  get runtime() {
    return mockRuntime;
  }
};

const addOnSandboxSdk = {
  get instance() {
    return mockAddOn;
  }
};

export default addOnSandboxSdk;
export { addOnSandboxSdk };

