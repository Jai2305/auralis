const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');
const vapiClient = require('../services/vapiClient');

const router = express.Router();
const prisma = new PrismaClient();

// Make a call to a contact
router.post('/make', authMiddleware, async (req, res) => {
  try {
    const { contactId, agentId } = req.body;

    if (!contactId) {
      return res.status(400).json({ error: 'Contact ID is required' });
    }

    // Verify ownership
    const contact = await prisma.contact.findUnique({ where: { id: contactId }, include: { campaign: true } });

    if (!contact || contact.campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    // Determine agent: prefer provided agentId, else use customer's defaultAgentId
    let agent;
    if (agentId) {
      agent = await prisma.agent.findUnique({ where: { id: agentId } });
      if (!agent || agent.customerId !== req.customerId) {
        return res.status(404).json({ error: 'Agent not found' });
      }
    } else {
      const customer = await prisma.customer.findUnique({ where: { id: req.customerId } });
      if (!customer || !customer.defaultAgentId) {
        return res.status(400).json({ error: 'No agent specified and customer has no default agent' });
      }
      agent = await prisma.agent.findUnique({ where: { id: customer.defaultAgentId } });
      if (!agent || agent.customerId !== req.customerId) {
        return res.status(404).json({ error: 'Default agent not found' });
      }
    }

    if (!process.env.VAPI_API_KEY) {
      return res.status(400).json({ 
        error: 'Vapi API key not configured',
        message: 'Add VAPI_API_KEY to .env to make real calls'
      });
    }

    if (!agent.vapiAgentId) {
      return res.status(400).json({ error: 'Selected agent has not been provisioned with Vapi' });
    }

    // Create call via Vapi
    const callData = await vapiClient.createCall({
      vapiAgentId: agent.vapiAgentId,
      phoneNumber: contact.phone,
      customerName: contact.name,
    });

    // Update contact status
    await prisma.contact.update({
      where: { id: contactId },
      data: { status: 'in-progress' },
    });

    res.status(201).json({
      message: 'Call initiated',
      callId: callData.id,
      contact: contact.name,
      phone: contact.phone,
    });
  } catch (error) {
    console.error('Error making call:', error);
    res.status(500).json({ 
      error: 'Failed to make call',
      details: error.message 
    });
  }
});

// Get call status
router.get('/status/:callId', authMiddleware, async (req, res) => {
  try {
    if (!process.env.VAPI_API_KEY) {
      return res.status(400).json({ 
        error: 'Vapi API key not configured'
      });
    }

    const callData = await vapiClient.getCall(req.params.callId);

    res.json({
      callId: callData.id,
      status: callData.status,
      duration: callData.duration,
      transcript: callData.transcript || null,
      summary: callData.summary || null,
    });
  } catch (error) {
    console.error('Error getting call status:', error);
    res.status(500).json({ 
      error: 'Failed to get call status',
      details: error.message 
    });
  }
});

// Get call history for a campaign
router.get('/campaign/:campaignId', authMiddleware, async (req, res) => {
  try {
    // Verify campaign ownership
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.campaignId },
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    // Get all contacts for this campaign
    const contacts = await prisma.contact.findMany({
      where: {
        campaignId: req.params.campaignId,
        status: { in: ['in-progress', 'completed', 'failed'] },
      },
    });

    res.json({
      campaignId: req.params.campaignId,
      totalContacts: contacts.length,
      inProgress: contacts.filter(c => c.status === 'in-progress').length,
      completed: contacts.filter(c => c.status === 'completed').length,
      failed: contacts.filter(c => c.status === 'failed').length,
    });
  } catch (error) {
    console.error('Error getting campaign call history:', error);
    res.status(500).json({ error: 'Failed to get call history' });
  }
});

// Get usage/billing information
router.get('/usage', authMiddleware, async (req, res) => {
  try {
    if (!process.env.VAPI_API_KEY) {
      return res.json({ 
        message: 'Vapi not configured',
        usage: null,
        note: 'Add VAPI_API_KEY to .env to track usage'
      });
    }

    const usage = await vapiClient.getUsage();

    res.json({
      totalCalls: usage.callCount || 0,
      totalMinutes: usage.totalMinutes || 0,
      estimatedCost: usage.estimatedCost || 0,
      currency: usage.currency || 'USD',
      period: usage.period || 'current month',
    });
  } catch (error) {
    console.error('Error getting usage:', error);
    res.status(500).json({ 
      error: 'Failed to get usage information',
      details: error.message 
    });
  }
});

module.exports = router;
