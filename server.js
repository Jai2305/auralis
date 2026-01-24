const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
// const agentsRoutes = require('./routes/agents'); // COMMENTED OUT - Agents functionality disabled
const campaignsRoutes = require('./routes/campaigns');
const contactsRoutes = require('./routes/contacts');
const callsRoutes = require('./routes/calls');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/auth', authRoutes);
// app.use('/api/agents', agentsRoutes); // COMMENTED OUT - Agents functionality disabled
app.use('/api/campaigns', campaignsRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/calls', callsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Auralis backend running on http://localhost:${PORT}`);
  console.log(`Frontend available at http://localhost:${PORT}`);
  
  // Log Vapi integration status
  if (process.env.VAPI_API_KEY) {
    console.log('✅ Vapi integration: ENABLED');
  } else {
    console.log('⚠️  Vapi integration: DISABLED (add VAPI_API_KEY to .env to enable)');
  }
});
