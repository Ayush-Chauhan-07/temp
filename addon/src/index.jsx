import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AppProvider } from './context/AppContext';
import { BrandProvider } from './context/BrandContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <BrandProvider>
        <App />
      </BrandProvider>
    </AppProvider>
  </React.StrictMode>
);

