import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { auth } from '@/lib/auth/auth';
import prisma from '@/lib/db/prisma';

const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/markdown',
  'text/csv',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id || !session?.user?.organizationId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const folderId = formData.get('folderId') as string | null;
    const description = formData.get('description') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `File type ${file.type} is not supported. Supported types: PDF, DOCX, TXT, MD, CSV, XLSX` },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File size exceeds 50MB limit' },
        { status: 400 }
      );
    }

    // Check document limit for free tier
    const org = await prisma.organization.findUnique({
      where: { id: session.user.organizationId },
    });

    if (org?.plan === 'FREE') {
      const docCount = await prisma.document.count({
        where: { organizationId: session.user.organizationId },
      });
      if (docCount >= 50) {
        return NextResponse.json(
          { error: 'Free tier limited to 50 documents. Upgrade to Pro to upload more.' },
          { status: 403 }
        );
      }
    }

    // Generate unique filename
    const ext = file.name.split('.').pop() || 'unknown';
    const uniqueName = `${uuidv4()}.${ext}`;
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    const filePath = join(uploadDir, uniqueName);

    // Ensure upload directory exists
    await mkdir(uploadDir, { recursive: true });

    // Write file to disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // Map MIME type to document type
    const typeMap: Record<string, string> = {
      'application/pdf': 'PDF',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
      'text/plain': 'TXT',
      'text/markdown': 'MD',
      'text/csv': 'CSV',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
    };

    // Create document record
    const document = await prisma.document.create({
      data: {
        title: file.name,
        description,
        type: typeMap[file.type] || 'UNKNOWN',
        filePath: `/uploads/${uniqueName}`,
        fileSize: file.size,
        organizationId: session.user.organizationId,
        folderId: folderId || undefined,
        uploadedById: session.user.id,
      },
    });

    // Create initial version
    await prisma.documentVersion.create({
      data: {
        documentId: document.id,
        version: 1,
        filePath: `/uploads/${uniqueName}`,
        changes: 'Initial upload',
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        organizationId: session.user.organizationId,
        action: 'create',
        resource: 'document',
        details: { documentId: document.id, title: file.name, fileSize: file.size },
      },
    });

    return NextResponse.json({
      success: true,
      data: document,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.organizationId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const folderId = searchParams.get('folderId');
    const includeArchived = searchParams.get('includeArchived') === 'true';

    const where: any = {
      organizationId: session.user.organizationId,
      folderId: folderId || undefined,
    };

    if (!includeArchived) {
      where.isArchived = false;
    }

    const documents = await prisma.document.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        uploadedBy: { select: { id: true, name: true, email: true } },
        folder: { select: { id: true, name: true } },
        _count: { select: { chunks: true } },
      },
    });

    return NextResponse.json({ success: true, data: documents });
  } catch (error) {
    console.error('List documents error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    );
  }
}