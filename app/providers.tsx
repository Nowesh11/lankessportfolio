'use client';
import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#131a22',
            color: '#e2dcc8',
            border: '1px solid #f59e0b44',
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.8rem',
          },
        }}
      />
    </SessionProvider>
  );
}
