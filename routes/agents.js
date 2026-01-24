const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');
const vapiClient = require('../services/vapiClient');

const router = express.Router();
const prisma = new PrismaClient();

// Get all agents for the customer
router.get('/', authMiddleware, async (req, res) => {
  try {
    const agents = await prisma.agent.findMany({
      where: { customerId: req.customerId },
    });
    res.json(agents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
});

// Get single agent
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const agent = await prisma.agent.findUnique({
      where: { id: req.params.id },
    });
    
    if (!agent || agent.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    res.json(agent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch agent' });
  }
});

// Create agent
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, prompt, voice } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Agent name is required' });
    }

    let vapiAgentId = null;

    // Try to create agent in Vapi if API key is configured
    if (process.env.VAPI_API_KEY) {
      try {
        const vapiAgent = await vapiClient.createAgent({
          name,
          prompt: prompt || 'You are a helpful assistant.',
          voice: voice || 'nova',
        });
        vapiAgentId = vapiAgent.id;
        console.log(`Created Vapi agent: ${vapiAgentId}`);
      } catch (vapiError) {
        console.error('Vapi agent creation failed:', vapiError.message);
        // Don't block local creation if Vapi fails, but log it
        res.status(206).json({ 
          warning: 'Agent created locally but Vapi integration failed',
          vapiError: vapiError.message 
        });
      }
    } else {
      console.log('VAPI_API_KEY not configured - using mock agent ID');
      vapiAgentId = `agent-${Date.now()}`; // Mock ID for demo
    }

    const agent = await prisma.agent.create({
      data: {
        customerId: req.customerId,
        name,
        prompt: prompt || '',
        voice: voice || 'alloy',
        vapiAgentId,
      },
    });

    res.status(201).json(agent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create agent' });
  }
});

// Update agent
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const agent = await prisma.agent.findUnique({
      where: { id: req.params.id },
    });

    if (!agent || agent.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    const updated = await prisma.agent.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update agent' });
  }
});

// Delete agent
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const agent = await prisma.agent.findUnique({
      where: { id: req.params.id },
    });

    if (!agent || agent.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    // Try to delete from Vapi if API key is configured
    if (process.env.VAPI_API_KEY && agent.vapiAgentId && !agent.vapiAgentId.startsWith('agent-')) {
      try {
        await vapiClient.deleteAgent(agent.vapiAgentId);
        console.log(`Deleted Vapi agent: ${agent.vapiAgentId}`);
      } catch (vapiError) {
        console.error('Vapi agent deletion failed:', vapiError.message);
        // Continue with local deletion even if Vapi fails
      }
    }

    await prisma.agent.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Agent deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete agent' });
  }
});

module.exports = router;
