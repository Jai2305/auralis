# Vapi Integration Guide

## Overview

Auralis now has **full Vapi integration** built in! You can make real AI-powered phone calls to your contacts.

---

## 🔑 Getting Your Vapi API Key

1. Go to https://www.vapi.ai
2. Sign up for a free account
3. Navigate to your dashboard
4. Find your **API Key** (usually in Settings)
5. Copy the key

---

## 🚀 Enabling Vapi Integration

### Step 1: Add Your API Key

Open your `.env` file and add:

```
VAPI_API_KEY="paste-your-api-key-here"
```

Replace `paste-your-api-key-here` with your actual Vapi API key.

### Step 2: Restart the Application

```powershell
npm start
```

You should see:
```
✅ Vapi integration: ENABLED
```

---

## 📞 Making Calls

### Via API

#### Make a Call

```bash
POST /api/calls/make
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "contactId": "contact-uuid",
  "agentId": "agent-uuid"
}
```

Response:
```json
{
  "message": "Call initiated",
  "callId": "call-id-from-vapi",
  "contact": "John Smith",
  "phone": "+1-555-0123"
}
```

#### Check Call Status

```bash
GET /api/calls/status/call-id-from-vapi
Authorization: Bearer YOUR_JWT_TOKEN
```

Response:
```json
{
  "callId": "call-123",
  "status": "completed",
  "duration": 245,
  "transcript": "Full call transcript here...",
  "summary": "Call summary here..."
}
```

#### Get Campaign Call History

```bash
GET /api/calls/campaign/campaign-uuid
Authorization: Bearer YOUR_JWT_TOKEN
```

Response:
```json
{
  "campaignId": "campaign-123",
  "totalContacts": 50,
  "inProgress": 5,
  "completed": 35,
  "failed": 10
}
```

#### Get Usage/Billing Info

```bash
GET /api/calls/usage
Authorization: Bearer YOUR_JWT_TOKEN
```

Response:
```json
{
  "totalCalls": 245,
  "totalMinutes": 1850,
  "estimatedCost": 45.50,
  "currency": "USD",
  "period": "current month"
}
```

---

## 🤖 How Agent Creation Works Now

### Without Vapi API Key

```
User creates agent → Mock ID generated → Stored locally
✓ UI works normally
✓ No actual calls made
```

### With Vapi API Key

```
User creates agent → Real Vapi API call → Vapi creates agent → ID stored
✓ UI works normally
✓ Real calls can be made
✓ Full Vapi integration active
```

---

## 🎙️ Voice Options

When creating an agent, you can choose from 6 AI voices:

- **Alloy** - Professional, neutral tone
- **Echo** - Warm, friendly tone
- **Fable** - Narrative, engaging tone
- **Onyx** - Deep, authoritative tone
- **Nova** - Bright, energetic tone (default)
- **Shimmer** - Clear, articulate tone

---

## 📊 Agent Customization

When creating an agent, you can set:

1. **Agent Name** - How you refer to it in Auralis
2. **Voice** - One of the 6 options above
3. **System Prompt** - Tells the agent how to behave

Example prompt:
```
You are a professional sales representative specializing in SaaS products.
Your goal is to understand the prospect's current challenges and propose solutions.
Be consultative and helpful. If the prospect isn't interested, respect their time.
```

---

## 🔄 Call Flow

### Step-by-Step

1. **User creates agent** with voice + prompt
   - Vapi creates real agent with your configuration

2. **User creates campaign** with agents
   - Groups agents for different purposes

3. **User adds contacts** to campaign
   - Builds the call list

4. **User initiates call** to a contact
   - `/api/calls/make` endpoint triggered
   - Vapi makes real phone call
   - Contact status changes to "in-progress"

5. **Call connects**
   - Agent answers with voice
   - Handles conversation via Vapi AI
   - Generates transcript and summary

6. **Call ends**
   - Contact status updated to "completed" or "failed"
   - Call data saved in Vapi
   - Usage tracked for billing

---

## ⚙️ Architecture

```
Frontend (UI)
    ↓ (create agent)
Backend (Express)
    ↓ (validate)
Vapi Service (vapiClient.js)
    ↓ (API call)
Vapi API (api.vapi.ai)
    ↓ (creates agent)
Vapi Infrastructure
    ↓ (makes calls)
Real Phone Lines
    ↓ (connects to)
Customer Phone
```

---

## 🛠️ Code Structure

### Vapi Service
**Location**: `services/vapiClient.js`

Exports:
- `createAgent()` - Create agent in Vapi
- `getAgent()` - Fetch agent details
- `updateAgent()` - Modify agent
- `deleteAgent()` - Remove from Vapi
- `createCall()` - Initiate phone call
- `getCall()` - Fetch call status
- `listCalls()` - Get call history
- `getUsage()` - Billing information
- `testConnection()` - Verify Vapi connection

### Calls Route
**Location**: `routes/calls.js`

Endpoints:
- `POST /api/calls/make` - Make a call
- `GET /api/calls/status/:callId` - Check call status
- `GET /api/calls/campaign/:campaignId` - Campaign call history
- `GET /api/calls/usage` - Billing information

### Agent Integration
**Location**: `routes/agents.js`

Changes:
- Agent creation now calls Vapi API
- Agent deletion removes from Vapi
- Real Vapi IDs stored (or mock if key missing)

---

## 🧪 Testing Without Real Calls

You can test the UI completely without a Vapi API key:

1. **Don't add** `VAPI_API_KEY` to `.env`
2. **Mock IDs** will be generated automatically
3. **UI works normally** for demo purposes
4. **When ready**: Add your key and enable real calls

---

## 🔐 Security Notes

⚠️ **Important**:
- Keep your API key **secret** and never commit to git
- `.env` file is in `.gitignore` (won't be tracked)
- Only admins should have access to the API key
- Rotate keys periodically
- Monitor usage for unusual activity

---

## 💾 Database Updates

The Contact model now tracks:
- `status` - pending, in-progress, completed, failed
- Auto-updates when calls are made
- Status history (timestamps) preserved

---

## 📈 Billing Information

Vapi charges based on:
- **Minutes of call time** - Usage tracked automatically
- **Pricing varies** - Check Vapi dashboard for rates
- **Invoice generation** - Available in Vapi dashboard
- **Usage limits** - Can be set per account

Track your usage:
```bash
GET /api/calls/usage
```

---

## 🐛 Troubleshooting

### "VAPI_API_KEY not configured"

**Solution**: Add your key to `.env`:
```
VAPI_API_KEY="your-actual-key-here"
```

### "Vapi agent creation failed"

**Reasons**:
- Invalid API key
- Network connectivity issue
- Account doesn't have access
- API quota exceeded

**Solution**: 
- Verify API key in Vapi dashboard
- Check internet connection
- Contact Vapi support

### "Call failed - invalid phone number"

**Solution**: 
- Phone numbers must be in E.164 format: `+1-555-0123`
- Or without dashes: `+15550123`

### "Call succeeded but no ringing"

**Possible reasons**:
- Number is incorrect
- Number doesn't accept calls
- Call filtering enabled on recipient
- Vapi account limitation

---

## 🎯 Next Steps

1. **Get Vapi API Key** from https://www.vapi.ai
2. **Add to .env**: `VAPI_API_KEY="your-key"`
3. **Restart app**: `npm start`
4. **Create test agent** via UI
5. **Add test contacts** to campaign
6. **Make test call** via API or UI
7. **Monitor usage** in Vapi dashboard
8. **Adjust agent prompt** as needed

---

## 📞 Support

- **Vapi Documentation**: https://docs.vapi.ai
- **Vapi Support**: support@vapi.ai
- **Auralis Issues**: Check code comments in `services/vapiClient.js`

---

## Version

- **Auralis**: 0.2.0 (with Vapi integration)
- **Vapi API**: v1 (as of January 2026)
- **Last Updated**: January 24, 2026

Ready to make your first AI-powered call! 🚀
