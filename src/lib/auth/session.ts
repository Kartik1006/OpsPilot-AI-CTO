import { auth } from '@/lib/auth/auth';

export async function getServerSession() {
  return await auth();
}

export async function requireAuth() {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  return session;
}

export async function requireRole(...roles: string[]) {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  if (!roles.includes(session.user.role)) {
    throw new Error('Forbidden: insufficient permissions');
  }
  return session;
}

/**
 * Get the current user's organization ID from session
 * Used for multi-tenant data isolation
 */
export async function getOrgId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.organizationId) {
    throw new Error('Unauthorized: no organization context');
  }
  return session.user.organizationId;
}