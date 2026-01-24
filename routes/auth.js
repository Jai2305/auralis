const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { email, password, customerName } = req.body;

    if (!email || !password || !customerName) {
      return res.status(400).json({ error: 'Email, password, and customer name are required' });
    }

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
      },
    });

    // Create customer
    const customer = await prisma.customer.create({
      data: {
        userId: user.id,
        name: customerName,
      },
    });

    // Create default agent for this customer (one agent per account)
    try {
      const defaultAgentName = `${customerName} Agent`;
      const defaultVoice = 'nova';
      const defaultPrompt = `You are a polite, professional, and concise agent. Keep replies short (1-2 sentences), answer queries patiently, and if the customer is interested, say: "Our director will call you shortly with details. Thank you!"`;

      // Attempt to create the agent in Vapi (if API key configured)
      let vapiAgentId = null;
      try {
        const vapiClient = require('../services/vapiClient');
        const vapiRes = await vapiClient.createAgent({
          name: defaultAgentName,
          voice: defaultVoice,
          prompt: defaultPrompt,
        });
        if (vapiRes && vapiRes.id) {
          vapiAgentId = vapiRes.id;
        }
      } catch (vapiErr) {
        // If Vapi isn't configured or call fails, we still create local agent
        console.warn('Vapi agent creation skipped or failed:', vapiErr.message || vapiErr);
      }

      // Persist agent record linked to customer
      const createdAgent = await prisma.agent.create({
        data: {
          customerId: customer.id,
          name: defaultAgentName,
          voice: defaultVoice,
          prompt: defaultPrompt,
          vapiAgentId,
        },
      });

      // Set this agent as the customer's defaultAgentId
      try {
        await prisma.customer.update({
          where: { id: customer.id },
          data: { defaultAgentId: createdAgent.id },
        });
      } catch (updErr) {
        console.warn('Failed to set defaultAgentId on customer:', updErr.message || updErr);
      }
    } catch (agentErr) {
      console.error('Failed to create default agent for new customer:', agentErr);
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, customerId: customer.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ 
      message: 'Signup successful',
      token,
      user: { id: user.id, email: user.email },
      customer: { id: customer.id, name: customer.name }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Get customer
    const customer = await prisma.customer.findFirst({ where: { userId: user.id } });

    // Generate token
    const token = jwt.sign(
      { userId: user.id, customerId: customer.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ 
      message: 'Login successful',
      token,
      user: { id: user.id, email: user.email },
      customer: { id: customer.id, name: customer.name }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
