import { registerSW } from 'virtual:pwa-register';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

try {
  registerSW({
    immediate: true,
    onRegisterError() {
      // Ignore service worker registration errors in unsupported/restricted environments
    },
  });
} catch {
  // Ignore synchronous SW registration errors
}

createRoot(document.getElementById('root')!).render(<App />);
