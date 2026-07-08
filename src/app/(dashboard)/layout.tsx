'use client';

import { SessionProvider } from 'next-auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import DashboardShell from './dashboard-shell';

export default function DashboardProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <DashboardShell>
          {children}
        </DashboardShell>
      </QueryClientProvider>
    </SessionProvider>
  );
}