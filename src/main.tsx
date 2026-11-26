import React from 'react';
import { registerSW } from 'virtual:pwa-register';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __ATOMIA_MOUNTED__?: boolean;
  }
}

window.__ATOMIA_MOUNTED__ = true;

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

interface ErrorBoundaryState {
  error: Error | null;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6 text-center text-slate-900 dark:bg-[#07090E] dark:text-slate-100">
          <h1 className="text-xl font-bold">Atomia</h1>
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Ocurrió un error al iniciar la aplicación. Recarga la página o limpia la caché del navegador.
          </p>
          <p className="mt-3 rounded-lg bg-slate-200/70 px-3 py-2 font-mono text-xs text-rose-700 dark:bg-slate-800 dark:text-rose-300">
            {this.state.error.message}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
