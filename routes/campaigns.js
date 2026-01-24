const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');
const vapiClient = require('../services/vapiClient');

const router = express.Router();
const prisma = new PrismaClient();

// Get all campaigns for the customer
router.get('/', authMiddleware, async (req, res) => {
  try {
    const campaigns = await prisma.campaign.findMany({
      where: { customerId: req.customerId },
      // AGENTS FEATURE COMMENTED OUT - DO NOT EXPOSE AGENT CONCEPT
      // include: { agents: true, contacts: true },
      include: { contacts: true },
    });
    res.json(campaigns);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

// Get single campaign
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id },
      // AGENTS FEATURE COMMENTED OUT - DO NOT EXPOSE AGENT CONCEPT
      // include: { agents: true, contacts: true },
      include: { contacts: true },
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    res.json(campaign);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch campaign' });
  }
});

// Create campaign
router.post('/', authMiddleware, async (req, res) => {
  try {
    // AGENTS FEATURE COMMENTED OUT - DO NOT EXPOSE AGENT CONCEPT
    // const { name, description, agentIds } = req.body;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Campaign name is required' });
    }

    const campaign = await prisma.campaign.create({
      data: {
        customerId: req.customerId,
        name,
        description: description || '',
        // AGENTS FEATURE COMMENTED OUT
        // agents: {
        //   connect: (agentIds || []).map(id => ({ id })),
        // },
      },
      // AGENTS FEATURE COMMENTED OUT
      // include: { agents: true },
      include: { contacts: true },
    });

    res.status(201).json(campaign);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create campaign' });
  }
});

// Update campaign
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id },
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    // AGENTS FEATURE COMMENTED OUT - DO NOT EXPOSE AGENT CONCEPT
    // const { agentIds, ...data } = req.body;
    const data = req.body;

    const updated = await prisma.campaign.update({
      where: { id: req.params.id },
      data: {
        ...data,
        // AGENTS FEATURE COMMENTED OUT
        // ...(agentIds && {
        //   agents: {
        //     set: agentIds.map(id => ({ id })),
        //   },
        // }),
      },
      // AGENTS FEATURE COMMENTED OUT
      // include: { agents: true },
      include: { contacts: true },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update campaign' });
  }
});

// Start campaign - triggers calls to all contacts
router.post('/:id/start', authMiddleware, async (req, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id },
      // AGENTS FEATURE COMMENTED OUT
      // include: { agents: true },
      include: { agents: true }, // Still need agents for campaign start
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(403).json({ error: 'Campaign not found or unauthorized' });
    }

    if (campaign.status === 'Active') {
      return res.status(400).json({ error: 'Campaign is already running' });
    }

    // Update campaign status to Active
    const updated = await prisma.campaign.update({
      where: { id: req.params.id },
      data: { status: 'Active' },
    });

    // Get all contacts for this campaign
    const contacts = await prisma.contact.findMany({
      where: { campaignId: req.params.id },
    });

    // Trigger calls for each contact (async, don't wait)
    if (contacts.length > 0) {
      // Determine agent to use: prefer campaign agent, otherwise fallback to customer's default agent
      let agent = null;
      if (campaign.agents && campaign.agents.length > 0) {
        agent = campaign.agents[0];
      } else {
        // Prefer the customer's defaultAgent if configured
        const customer = await prisma.customer.findUnique({
          where: { id: req.customerId },
          include: { defaultAgent: true },
        });
        if (customer && customer.defaultAgent) {
          agent = customer.defaultAgent;
        } else {
          agent = await prisma.agent.findFirst({ where: { customerId: req.customerId } });
        }
      }

      if (!agent) {
        console.warn('No agent available for this customer; skipping call initiation.');
      } else {
        contacts.forEach(async (contact) => {
          try {
            // Update contact status to Calling
            await prisma.contact.update({
              where: { id: contact.id },
              data: { status: 'Calling' },
            });

            // Make the call via Vapi
            try {
              const call = await vapiClient.createCall({
                assistantId: agent.vapiAgentId,
                phoneNumber: contact.phone,
                customerNumber: process.env.CUSTOMER_PHONE || '+1234567890',
              });

              // Store call ID for tracking
              await prisma.call.create({
                data: {
                  externalCallId: call.id || 'mock-' + Date.now(),
                  campaignId: req.params.id,
                  contactId: contact.id,
                  agentId: agent.id,
                  customerId: req.customerId,
                  status: 'Initiated',
                },
              });
            } catch (vapiError) {
              console.error(`Vapi call failed for ${contact.phone}:`, vapiError.message);
              // Still mark as attempted
              await prisma.call.create({
                data: {
                  externalCallId: 'failed-' + Date.now(),
                  campaignId: req.params.id,
                  contactId: contact.id,
                  agentId: agent.id,
                  customerId: req.customerId,
                  status: 'Failed',
                },
              });
            }
          } catch (error) {
            console.error(`Error processing contact ${contact.id}:`, error);
          }
        });
      }
    }

    res.json({
      message: 'Campaign started',
      campaign: updated,
      contactsCount: contacts.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to start campaign' });
  }
});

// Delete campaign
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id },
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    await prisma.campaign.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Campaign deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete campaign' });
  }
});

module.exports = router;
