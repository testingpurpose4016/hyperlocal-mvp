/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Card, Button } from './components';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- Error Components ---

export interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary?: () => void;
}

export const ErrorFallback = ({ error, resetErrorBoundary }: ErrorFallbackProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
      <div className="bg-card border rounded-xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2">Something went wrong</h2>
        
        <p className="text-muted-foreground mb-6 text-sm">
          {error.message || 'An unexpected error occurred. Please try again.'}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2">
          {resetErrorBoundary && (
            <Button onClick={resetErrorBoundary} variant="secondary" className="flex-1">
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          )}
          
          <Button 
            onClick={() => window.location.reload()} 
            variant={resetErrorBoundary ? "secondary" : "primary"}
            className="flex-1"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reload Page
          </Button>
        </div>
      </div>
    </div>
  );
};

export const NotFoundError = () => {
  const navigate = useNavigate();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
      <div className="bg-card border rounded-xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2">Page Not Found</h2>
        
        <p className="text-muted-foreground mb-6 text-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Button onClick={() => navigate(-1)} variant="secondary" className="flex-1">
            <RotateCcw className="w-4 h-4 mr-2" />
            Go Back
          </Button>
          
          <Button onClick={() => navigate('/')} className="flex-1">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export const NetworkError = ({ onRetry }: { onRetry?: () => void }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
      <div className="bg-card border rounded-xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2">Network Error</h2>
        
        <p className="text-muted-foreground mb-6 text-sm">
          Unable to connect to the server. Please check your internet connection and try again.
        </p>
        
        <Button onClick={onRetry} className="w-full">
          <RotateCcw className="w-4 h-4 mr-2" />
          Retry Connection
        </Button>
      </div>
    </div>
  );
};

export const GenericError = ({ 
  title = "Error", 
  message = "An error occurred", 
  onRetry 
}: { 
  title?: string; 
  message?: string; 
  onRetry?: () => void 
}) => {
 return (
    <Card className="p-6 max-w-md mx-auto text-center">
      <div className="flex justify-center mb-4">
        <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
          <AlertCircle className="w-6 h-6 text-destructive" />
        </div>
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4 text-sm">{message}</p>
      
      {onRetry && (
        <Button onClick={onRetry} className="w-full">
          <RotateCcw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      )}
    </Card>
  );
};

// --- Toast-like Notification Components ---

export const SuccessToast = ({ 
  message, 
  onDismiss 
}: { 
  message: string; 
  onDismiss?: () => void 
}) => {
 return (
    <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center mr-2">
        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
      <span className="mr-2">{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="ml-2 text-white/80 hover:text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      )}
    </div>
  );
};

export const ErrorToast = ({ 
  message, 
  onDismiss 
}: { 
  message: string; 
  onDismiss?: () => void 
}) => {
  return (
    <div className="fixed top-4 right-4 z-50 bg-destructive text-white px-4 py-3 rounded-lg shadow-lg flex items-center animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-destructive/80 flex items-center justify-center mr-2">
        <AlertCircle className="w-4 h-4" />
      </div>
      <span className="mr-2">{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="ml-2 text-white/80 hover:text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      )}
    </div>
  );
};

export const InfoToast = ({ 
  message, 
  onDismiss 
}: { 
  message: string; 
  onDismiss?: () => void 
}) => {
  return (
    <div className="fixed top-4 right-4 z-50 bg-blue-50 text-white px-4 py-3 rounded-lg shadow-lg flex items-center animate-fade-in">
      <div className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center mr-2">
        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <span className="mr-2">{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="ml-2 text-white/80 hover:text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      )}
    </div>
  );
};