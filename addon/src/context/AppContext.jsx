import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { initDocumentSandbox, isDocumentApiAvailable } from '../services/documentApi';

const AppContext = createContext(null);

// Simulated Adobe user ID for development
const DEV_USER_ID = 'dev_user_' + Math.random().toString(36).substr(2, 9);

export function AppProvider({ children }) {
  const [userId, setUserId] = useState(DEV_USER_ID);
  const [currentView, setCurrentView] = useState('loading'); // loading, onboarding, main
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);
  const [isAdobeExpress, setIsAdobeExpress] = useState(false);
  const [documentSandboxReady, setDocumentSandboxReady] = useState(false);
  const sandboxInitRef = useRef(false);

  // Initialize Adobe Express SDK and Document Sandbox
  useEffect(() => {
    const initAdobe = async () => {
      // Check if we're running inside Adobe Express
      if (typeof window !== 'undefined' && window.addOnUISdk) {
        console.log('[AppContext] Adobe Express SDK detected, initializing...');
        
        try {
          // Wait for SDK to be ready
          await window.addOnUISdk.ready;
          setIsAdobeExpress(true);
          console.log('[AppContext] Adobe Express SDK ready');

          // Initialize document sandbox (only once)
          if (!sandboxInitRef.current) {
            sandboxInitRef.current = true;
            try {
              await initDocumentSandbox(window.addOnUISdk);
              setDocumentSandboxReady(true);
              console.log('[AppContext] Document sandbox initialized');
            } catch (sandboxError) {
              console.error('[AppContext] Failed to initialize document sandbox:', sandboxError);
              // Don't block the app if sandbox fails
            }
          }
        } catch (error) {
          console.error('[AppContext] Failed to initialize Adobe Express SDK:', error);
        }
      } else {
        console.log('[AppContext] Not running in Adobe Express (development mode)');
        // In development mode, we can still use the canvas preview
        setIsAdobeExpress(false);
      }
    };

    initAdobe();
  }, []);

  const showNotification = useCallback((message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  // Check if we can use the document API
  const canUseDocumentApi = useCallback(() => {
    return isAdobeExpress && documentSandboxReady && isDocumentApiAvailable();
  }, [isAdobeExpress, documentSandboxReady]);

  const value = {
    userId,
    setUserId,
    currentView,
    setCurrentView,
    isLoading,
    setIsLoading,
    error,
    setError,
    clearError,
    notification,
    showNotification,
    isAdobeExpress,
    documentSandboxReady,
    canUseDocumentApi,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
