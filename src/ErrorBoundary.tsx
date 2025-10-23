import { Component, ReactNode } from "react";
import { ErrorFallback } from './shared/errors';

// NOTE: Once you get Clerk working you can simplify this error boundary
// or remove it entirely.
export class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: unknown) {
    // Check if this is a clerk error
    const errorText = "" + (error as any).toString();
    if (
      errorText.includes("@clerk/clerk-react") &&
      errorText.includes("publishableKey")
    ) {
      // For Clerk-specific errors, we'll create a custom error object
      return {
        error: {
          message: "Clerk configuration error: Missing publishable key",
          stack: errorText
        } as Error
      };
    }

    // For other errors, create a standard error object
    return { 
      error: error instanceof Error ? error : new Error(errorText) 
    };
  }

  componentDidCatch() {}

  render() {
    if (this.state.error !== null) {
      return (
        <ErrorFallback 
          error={this.state.error} 
          resetErrorBoundary={() => window.location.reload()} 
        />
      );
    }

    return this.props.children;
  }
}