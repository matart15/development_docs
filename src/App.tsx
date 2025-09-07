import './index.css';

import { Routes } from '@generouted/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { ErrorBoundary } from './components/error-boundary';
import { AuthProvider } from './contexts/AuthProvider';

const queryClient = new QueryClient();

export const App = () => {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <Routes />
        </ErrorBoundary>
      </QueryClientProvider>
    </AuthProvider>
  );
};
