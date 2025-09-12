import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/Routes.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AuthProvider from "./providers/AuthProvider.jsx";
import { Toaster } from "react-hot-toast";
import { WorkersProvider } from './contexts/WorkersContext';
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary.jsx";

// Create a custom error boundary for the app
const AppErrorBoundary = ({ children }) => {
  return (
    <ErrorBoundary 
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="text-center p-8 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-6">
              We're sorry, but something went wrong. Please try refreshing the page.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Refresh Page
            </button>
          </div>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  );
};

// Check if environment variables are loaded (development only)
const checkEnv = () => {
  if (import.meta.env.DEV) {
    const apiUrl = import.meta.env.VITE_API_URL;
    console.log('Environment check - VITE_API_URL:', apiUrl);
    
    if (!apiUrl || apiUrl === 'undefined') {
      console.error('❌ VITE_API_URL environment variable is missing or undefined');
    } else {
      console.log('✅ VITE_API_URL loaded successfully:', apiUrl);
    }
  }
};

// Test backend connection on app start (development only)
const testBackendConnection = async () => {
  if (import.meta.env.DEV) {
    const apiUrl = import.meta.env.VITE_API_URL;
    console.log('Environment VITE_API_URL:', apiUrl);
    
    if (apiUrl && apiUrl !== 'undefined') {
      try {
        const response = await fetch(apiUrl);
        console.log('Backend connection test:', response.status, response.statusText);
      } catch (error) {
        console.error('Backend connection failed. Please check:');
        console.error('1. Is your backend server running?');
        console.error('2. Is the URL correct?', apiUrl);
        console.error('3. Error details:', error.message);
      }
    } else {
      console.error('VITE_API_URL is not configured in environment variables');
    }
  }
};

// Call the checks (only in development)
if (import.meta.env.DEV) {
  checkEnv();
  testBackendConnection();
}

// Create query client with default options
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Loading component for router
const RouterLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading application...</p>
    </div>
  </div>
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppErrorBoundary>
      <WorkersProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <RouterProvider 
              router={router} 
              fallbackElement={<RouterLoading />}
            />
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10B981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#EF4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </AuthProvider>
        </QueryClientProvider>
      </WorkersProvider>
    </AppErrorBoundary>
  </StrictMode>
);