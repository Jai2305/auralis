const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();
const prisma = new PrismaClient();

// Get all contacts for the customer (via campaigns owned by customer)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const contacts = await prisma.contact.findMany({
      where: { campaign: { customerId: req.customerId } },
      include: { campaign: true },
    });
    res.json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// Get contacts for a campaign
router.get('/campaign/:campaignId', authMiddleware, async (req, res) => {
  try {
    // Verify campaign ownership
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.campaignId },
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    const contacts = await prisma.contact.findMany({
      where: { 
        campaignId: req.params.campaignId 
      },
    });
    res.json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

// Get single contact
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const contact = await prisma.contact.findUnique({
      where: { id: req.params.id },
      include: { campaign: true },
    });

    if (!contact || contact.campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    res.json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
});

// Create contact
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { campaignId, name, phone } = req.body;

    if (!campaignId || !name || !phone) {
      return res.status(400).json({ error: 'Campaign ID, name, and phone are required' });
    }

    // Verify campaign ownership
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
    });

    if (!campaign || campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Campaign not found' });
    }

    const contact = await prisma.contact.create({
      data: {
        campaignId,
        name,
        phone,
      },
    });

    res.status(201).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create contact' });
  }
});

// Update contact
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const contact = await prisma.contact.findUnique({
      where: { id: req.params.id },
      include: { campaign: true },
    });

    if (!contact || contact.campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    const updated = await prisma.contact.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

// Delete contact
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const contact = await prisma.contact.findUnique({
      where: { id: req.params.id },
      include: { campaign: true },
    });

    if (!contact || contact.campaign.customerId !== req.customerId) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    await prisma.contact.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Contact deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

module.exports = router;
