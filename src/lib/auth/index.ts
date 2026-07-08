export { auth, signIn, signOut, handlers } from './auth';

// Re-export types for convenience
export type { Session } from 'next-auth';
export type { Role } from '@prisma/client';