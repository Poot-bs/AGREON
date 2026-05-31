import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import './index.css';
import './styles/farmvista.css';
import './styles/shell.css';
import './styles/command-center.css';
import './styles/maps.css';
import './styles/analytics.css';
import './styles/fields.css';
import './styles/irrigation.css';
import './styles/ai-analysis.css';
import './styles/global-ai-scan.css';
import './styles/modal.css';
import './styles/devices.css';
import './styles/settings.css';
import './i18n';

// Initialize Theme
const savedTheme = (() => {
  try {
    const stored = localStorage.getItem('agreon-theme');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed?.state?.theme || 'light';
    }
  } catch { /* ignore */ }
  return 'light';
})();

if (savedTheme === 'dark') {
  document.documentElement.classList.add('dark');
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);
