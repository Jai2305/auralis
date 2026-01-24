// Script to populate demo data
// Run with: node scripts/seedDemo.js

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function seedDemo() {
  try {
    console.log('🌱 Seeding demo data...');

    // Create demo user
    const user = await prisma.user.create({
      data: {
        email: 'demo@auralis.io',
        passwordHash: await bcrypt.hash('DemoPass123', 10),
      },
    });

    console.log('✅ Created demo user');

    // Create demo customer
    const customer = await prisma.customer.create({
      data: {
        userId: user.id,
        name: 'Acme Corporation',
      },
    });

    console.log('✅ Created demo customer');

    // Create demo agents
    const agent1 = await prisma.agent.create({
      data: {
        customerId: customer.id,
        name: 'Sales Agent Pro',
        prompt: 'You are an experienced sales representative. Your goal is to understand customer needs and present relevant solutions. Be professional but friendly.',
        voice: 'nova',
        vapiAgentId: 'agent-sales-001',
      },
    });

    const agent2 = await prisma.agent.create({
      data: {
        customerId: customer.id,
        name: 'Support Agent',
        prompt: 'You are a helpful customer support representative. Answer questions, troubleshoot issues, and ensure customer satisfaction.',
        voice: 'shimmer',
        vapiAgentId: 'agent-support-001',
      },
    });

    const agent3 = await prisma.agent.create({
      data: {
        customerId: customer.id,
        name: 'Appointment Scheduler',
        prompt: 'You help schedule appointments and answer questions about availability.',
        voice: 'alloy',
        vapiAgentId: 'agent-scheduler-001',
      },
    });

    console.log('✅ Created 3 demo agents');

    // Create demo campaign
    const campaign = await prisma.campaign.create({
      data: {
        customerId: customer.id,
        name: 'Q1 2024 Sales Outreach',
        description: 'Initial outreach campaign to new leads in the enterprise segment',
        status: 'active',
        agents: {
          connect: [{ id: agent1.id }, { id: agent2.id }],
        },
      },
    });

    console.log('✅ Created demo campaign');

    // Create demo contacts
    const contacts = await Promise.all([
      prisma.contact.create({
        data: {
          customerId: customer.id,
          campaignId: campaign.id,
          name: 'Alice Johnson',
          phone: '+1-555-0101',
          status: 'completed',
        },
      }),
      prisma.contact.create({
        data: {
          customerId: customer.id,
          campaignId: campaign.id,
          name: 'Bob Smith',
          phone: '+1-555-0102',
          status: 'in-progress',
        },
      }),
      prisma.contact.create({
        data: {
          customerId: customer.id,
          campaignId: campaign.id,
          name: 'Carol Davis',
          phone: '+1-555-0103',
          status: 'pending',
        },
      }),
      prisma.contact.create({
        data: {
          customerId: customer.id,
          campaignId: campaign.id,
          name: 'David Wilson',
          phone: '+1-555-0104',
          status: 'failed',
        },
      }),
      prisma.contact.create({
        data: {
          customerId: customer.id,
          campaignId: campaign.id,
          name: 'Eve Martinez',
          phone: '+1-555-0105',
          status: 'pending',
        },
      }),
    ]);

    console.log('✅ Created 5 demo contacts');

    console.log('\n✨ Demo data seeded successfully!\n');
    console.log('Login with:');
    console.log('  Email: demo@auralis.io');
    console.log('  Password: DemoPass123\n');

    await prisma.$disconnect();
  } catch (error) {
    console.error('❌ Error seeding demo data:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

seedDemo();
