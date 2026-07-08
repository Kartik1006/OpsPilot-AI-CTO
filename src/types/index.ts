export type Plan = 'FREE' | 'PRO' | 'ENTERPRISE';
export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
export type MembershipStatus = 'ACTIVE' | 'INVITED' | 'DEACTIVATED';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  plan: Plan;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: Role;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Document {
  id: string;
  title: string;
  description: string | null;
  type: string;
  filePath: string;
  fileSize: number;
  metadata: Record<string, unknown>;
  organizationId: string;
  folderId: string | null;
  uploadedById: string;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  organizationId: string;
  isPrivate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DocumentChunk {
  id: string;
  documentId: string;
  content: string;
  pageNumber: number | null;
  section: string | null;
  chunkIndex: number;
}

export interface ChatConversation {
  id: string;
  title: string;
  userId: string;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  citations: Citation[];
  createdAt: Date;
}

export interface Citation {
  documentId: string;
  chunkId: string;
  title: string;
  pageNumber?: number;
  excerpt?: string;
}

export interface SearchLog {
  id: string;
  userId: string;
  query: string;
  results: number;
  answered: boolean;
  timestamp: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  details: Record<string, unknown>;
  organizationId: string;
  createdAt: Date;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}