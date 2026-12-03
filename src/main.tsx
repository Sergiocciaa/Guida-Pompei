import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex items-center justify-center bg-travertine text-obsidian p-6">
          <div className="max-w-md w-full bg-white border border-stone-border rounded-3xl p-6 text-center space-y-4">
            <h1 className="font-serif text-xl font-bold text-obsidian">
              Si è verificato un problema durante il caricamento
            </h1>
            <p className="text-sm text-slate-ink">
              Ricarica la pagina o ripristina i dati salvati della guida per continuare.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem('pompei_guida_custom_tappe_v1');
                  localStorage.removeItem('pompei_guida_custom_source_v1');
                } catch {
                  // Ignore storage errors
                }
                window.location.reload();
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-pompeian text-white text-sm font-semibold"
            >
              Ricarica applicazione
            </button>
          </div>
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
