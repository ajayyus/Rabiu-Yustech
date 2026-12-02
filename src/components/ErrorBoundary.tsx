import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class WorkspaceErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected connection error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('WorkspaceErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="rounded-2xl border border-rose-400/30 bg-[#1a1325] p-5 text-sm text-[#f3eff9]"
        >
          <p className="font-semibold text-rose-300">
            {this.props.fallbackTitle ?? 'Something went wrong loading this workspace feature.'}
          </p>
          <p className="mt-1.5 text-xs text-[#b5abc7]">
            Please sign in again or continue directly via WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="mt-3 rounded-lg border border-[#d6c6f0]/20 px-3 py-1.5 text-xs font-medium text-[#f3eff9] hover:border-[#9b6bff]"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
