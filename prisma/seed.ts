import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Office
  const office = await prisma.office.create({
    data: {
      name: 'Real Estate HQ',
      address: '123 Property Lane, Sydney NSW 2000',
    },
  });

  // Create Users
  const admin = await prisma.user.create({
    data: {
      name: 'Demo Admin',
      email: 'admin@realprint.demo',
      role: 'AGENCY_ADMIN',
      officeId: office.id,
    },
  });

  const agent = await prisma.user.create({
    data: {
      name: 'Sarah Agent',
      email: 'sarah@realprint.demo',
      role: 'AGENT',
      officeId: office.id,
    },
  });

  // Create Supplier
  const printer = await prisma.supplier.create({
    data: {
      name: 'PrintHub Enterprise',
      email: 'orders@printhub.demo',
      type: 'PRINTER',
      apiEndpoint: 'https://api.printhub.demo/v1',
    },
  });

  // Create Campaigns
  await prisma.campaign.create({
    data: {
      title: '42 Ocean View Dr - Just Listed',
      type: 'JUST_LISTED',
      status: 'IN_PRODUCTION',
      agentId: agent.id,
      officeId: office.id,
      printSize: 'DL',
      printStock: '150gsm Gloss',
      printSides: 'Double',
      totalQuantity: 2500,
      totalCost: 375.00,
      targetDropDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    },
  });

  await prisma.campaign.create({
    data: {
      title: 'Spring Market Update 2026',
      type: 'MARKET_UPDATE',
      status: 'COMPLETED',
      agentId: admin.id,
      officeId: office.id,
      printSize: 'A4',
      printStock: '150gsm Silk',
      printSides: 'Double',
      totalQuantity: 10000,
      totalCost: 1500.00,
      targetDropDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 days ago
    },
  });

  await prisma.campaign.create({
    data: {
      title: '15 Park Ave - Auction Reminder',
      type: 'AUCTION',
      status: 'DRAFT',
      agentId: agent.id,
      officeId: office.id,
      printSize: 'A5',
      printStock: '250gsm Gloss',
      printSides: 'Single',
      totalQuantity: 1000,
      totalCost: 200.00,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
