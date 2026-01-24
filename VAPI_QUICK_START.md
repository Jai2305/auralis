# Vapi Integration - Quick Setup

## ⚡ 3-Step Setup

### 1. Get API Key
Go to https://www.vapi.ai → Get your API key

### 2. Add to .env
```
VAPI_API_KEY="paste-your-key-here"
```

### 3. Restart
```powershell
npm start
```

**Done!** Now when you create agents, they'll be real Vapi agents.

---

## 📞 Make Your First Call

### Endpoint
```
POST /api/calls/make
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

### Request Body
```json
{
  "contactId": "contact-id-from-db",
  "agentId": "agent-id-from-db"
}
```

### Response
```json
{
  "message": "Call initiated",
  "callId": "call-123-from-vapi",
  "contact": "John Smith",
  "phone": "+1-555-0123"
}
```

---

## 📊 New API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/calls/make | Initiate a call |
| GET | /api/calls/status/:callId | Check call status |
| GET | /api/calls/campaign/:campaignId | Campaign call history |
| GET | /api/calls/usage | Billing info |

---

## 🔄 What Changed

### Now With Vapi:

✅ **Agent creation** → Real Vapi agents created  
✅ **Agent deletion** → Removed from Vapi  
✅ **Make calls** → Real phone calls via Vapi  
✅ **Track calls** → Full call history and transcripts  
✅ **Monitor usage** → Track billing information  

### Works Without Vapi Key:

✅ **UI still works** - All UI features unchanged  
✅ **Demo still works** - Mock IDs generated  
✅ **Can add key anytime** - No restart needed after adding key  

---

## 📁 New Files

```
services/
  └── vapiClient.js          # Vapi API integration
routes/
  └── calls.js               # Call management endpoints
VAPI_INTEGRATION.md           # Full integration guide
```

---

## 🎯 Complete Flow

```
1. User creates agent
   ↓
   Vapi creates real agent with voice + prompt
   ↓
2. User creates campaign (groups agents)
   ↓
3. User adds contacts
   ↓
4. User makes call: POST /api/calls/make
   ↓
   Vapi dials number
   ↓
   Agent answers with AI voice
   ↓
   Natural conversation happens
   ↓
5. Call ends
   ↓
   Transcript + summary saved
   ↓
   Usage tracked for billing
```

---

## 🔐 Important

- Keep API key in `.env` (never in code)
- `.env` is in `.gitignore` (won't be committed)
- Only share key with admins
- Rotate keys periodically

---

## ❓ Common Questions

**Q: Do I need Vapi API key to run the app?**  
A: No, it works without it. Agents get mock IDs. Add key when ready for real calls.

**Q: Can I switch keys without restarting?**  
A: No, app needs restart to pick up new .env values.

**Q: What if Vapi API fails?**  
A: Agent still created locally. Error logged. You can fix and retry.

**Q: How much does Vapi cost?**  
A: Check https://www.vapi.ai/pricing - varies by minutes used.

---

Read full guide: [VAPI_INTEGRATION.md](VAPI_INTEGRATION.md)
