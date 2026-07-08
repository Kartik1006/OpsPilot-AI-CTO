'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function AuthErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  const errorMessages: Record<string, string> = {
    CredentialsSignin: 'Invalid email or password',
    AccessDenied: 'Access denied. You do not have permission.',
    OAuthAccountNotLinked: 'This email is already associated with another account.',
    OAuthSignin: 'Failed to sign in with the provider.',
    OAuthCallback: 'Failed to complete the sign-in process.',
    Default: 'An authentication error occurred.',
  };

  return (
    <div className="space-y-6 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Authentication Error</h1>
      <p className="text-muted-foreground">
        {errorMessages[error || 'Default']}
      </p>
      <Link
        href="/auth/login"
        className="inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Back to Sign In
      </Link>
    </div>
  );
}