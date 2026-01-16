import React from 'react';
import { useApp } from './context/AppContext';
import { useBrand } from './context/BrandContext';
import OnboardingWizard from './components/onboarding/OnboardingWizard';
import MainApp from './components/MainApp';
import Loader from './components/common/Loader';
import Notification from './components/common/Notification';

function App() {
  const { currentView, isLoading, notification } = useApp();
  const { brand } = useBrand();

  return (
    <div className="min-h-screen bg-adobe-gray-50">
      {/* Global loader */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <Loader size="lg" />
        </div>
      )}

      {/* Notification toast */}
      {notification && (
        <Notification message={notification.message} type={notification.type} />
      )}

      {/* Main content */}
      <div className="h-full">
        {currentView === 'loading' && (
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <Loader size="lg" />
              <p className="mt-4 text-adobe-gray-600">Loading RepurposeAI...</p>
            </div>
          </div>
        )}

        {currentView === 'onboarding' && <OnboardingWizard />}

        {currentView === 'main' && brand && <MainApp />}
      </div>
    </div>
  );
}

export default App;

