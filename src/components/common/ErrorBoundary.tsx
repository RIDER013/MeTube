import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Something went wrong while loading RiderHub.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('RiderHub ErrorBoundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center p-6">
          <div className="max-w-sm w-full bg-[#181818] border border-[#272727] rounded-3xl p-6 text-center space-y-4">
            <h2 className="text-base font-bold text-white">Something went wrong</h2>
            <p className="text-xs text-[#aaa] break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl transition-colors"
            >
              Reload RiderHub
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
