import { PrismaClient, Role, TicketStatus, TicketPriority } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  // Seed default Enterprise Organization
  const acme = await prisma.organization.upsert({
    where: { name: 'Acme Corp' },
    update: {},
    create: {
      name: 'Acme Corp',
      domain: 'acme.com',
    },
  });

  // Seed Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@omnidesk.com' },
    update: {},
    create: {
      email: 'admin@omnidesk.com',
      name: 'Admin User',
      passwordHash,
      role: Role.ADMIN,
    },
  });

  const agent = await prisma.user.upsert({
    where: { email: 'agent@omnidesk.com' },
    update: {},
    create: {
      email: 'agent@omnidesk.com',
      name: 'Agent Sarah',
      passwordHash,
      role: Role.AGENT,
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'customer@acme.com' },
    update: {},
    create: {
      email: 'customer@acme.com',
      name: 'John Customer',
      passwordHash,
      role: Role.CUSTOMER,
      organizationId: acme.id,
    },
  });

  // Seed Sla rules
  await prisma.sla.upsert({
    where: { organizationId: acme.id },
    update: {},
    create: {
      organizationId: acme.id,
      responseTimeMin: 60,
      resolutionTimeMin: 240,
    },
  });

  // Seed Ticket
  const ticket = await prisma.ticket.create({
    data: {
      title: 'Unable to provision cloud instance',
      description: 'Getting a timeout error when launching new instances on virtual machine pool.',
      status: TicketStatus.OPEN,
      priority: TicketPriority.HIGH,
      creatorId: customer.id,
      assigneeId: agent.id,
      organizationId: acme.id,
    },
  });

  // Seed Comment
  await prisma.comment.create({
    data: {
      body: 'Investigating the virtual network pool logs right now.',
      ticketId: ticket.id,
      authorId: agent.id,
      isInternal: true,
    },
  });

  // Seed Tags
  const bugTag = await prisma.tag.upsert({
    where: { name: 'Cloud-Issue' },
    update: {},
    create: { name: 'Cloud-Issue', color: '#EF4444' },
  });

  await prisma.ticket.update({
    where: { id: ticket.id },
    data: {
      tags: {
        connect: { id: bugTag.id },
      },
    },
  });

  // Seed KB Article
  await prisma.knowledgeBase.create({
    data: {
      title: 'Troubleshooting VM Instance Timeouts',
      slug: 'troubleshooting-vm-timeouts',
      content: 'This guide resolves common provisioning network failures...',
      isPublic: true,
      authorId: agent.id,
    },
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
