import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo organization
  const org = await prisma.organization.upsert({
    where: { slug: 'demo-org' },
    update: {},
    create: {
      name: 'Demo Organization',
      slug: 'demo-org',
      plan: 'PRO',
    },
  });

  console.log(`✓ Created organization: ${org.name}`);

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      name: 'Admin User',
      passwordHash: adminPassword,
      role: 'ADMIN',
      organizationId: org.id,
    },
  });
  console.log(`✓ Created admin user: ${admin.email}`);

  // Create manager user
  const managerPassword = await bcrypt.hash('manager123', 12);
  const manager = await prisma.user.upsert({
    where: { email: 'manager@demo.com' },
    update: {},
    create: {
      email: 'manager@demo.com',
      name: 'Manager User',
      passwordHash: managerPassword,
      role: 'MANAGER',
      organizationId: org.id,
    },
  });
  console.log(`✓ Created manager user: ${manager.email}`);

  // Create employee user
  const employeePassword = await bcrypt.hash('employee123', 12);
  const employee = await prisma.user.upsert({
    where: { email: 'employee@demo.com' },
    update: {},
    create: {
      email: 'employee@demo.com',
      name: 'Employee User',
      passwordHash: employeePassword,
      role: 'EMPLOYEE',
      organizationId: org.id,
    },
  });
  console.log(`✓ Created employee user: ${employee.email}`);

  // Create sample folders
  const hrFolder = await prisma.folder.create({
    data: {
      name: 'HR Documents',
      organizationId: org.id,
    },
  });

  const itFolder = await prisma.folder.create({
    data: {
      name: 'IT Policies',
      organizationId: org.id,
    },
  });

  const opsFolder = await prisma.folder.create({
    data: {
      name: 'Operations',
      organizationId: org.id,
    },
  });

  console.log('✓ Created sample folders');

  // Create a sample audit log
  await prisma.auditLog.create({
    data: {
      userId: admin.id,
      organizationId: org.id,
      action: 'create',
      resource: 'seed',
      details: { type: 'database_seed', timestamp: new Date().toISOString() },
    },
  });

  console.log('');
  console.log('✅ Seeding complete!');
  console.log('');
  console.log('📋 Demo Accounts:');
  console.log('   Admin:    admin@demo.com / admin123');
  console.log('   Manager:  manager@demo.com / manager123');
  console.log('   Employee: employee@demo.com / employee123');
  console.log('');
  console.log(`🔗 Organization slug: ${org.slug}`);
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });