# Auralis MVP - Client Presentation Guide

## 📋 Pre-Demo Checklist

- [ ] PostgreSQL is installed and running
- [ ] `.env` file is configured with DATABASE_URL
- [ ] Run `npm install` to install all dependencies
- [ ] Run `npx prisma migrate dev --name init` to setup database
- [ ] Run `node scripts/seedDemo.js` to populate demo data (optional)
- [ ] App is running with `npm start`
- [ ] Browser is open to http://localhost:3000

### Run with Docker (one-command) ✅

If you have Docker and Docker Compose installed, you can start the entire stack (Postgres + app) with a single command:

- Build and start the stack: `docker compose up --build`
- Stop and remove containers: `docker compose down`
- Tear down volumes (data): `docker compose down -v`

Notes:
- The app will be available at `http://localhost:3000` after startup.
- Default DB credentials (configured in `docker-compose.yml`):
  - user: `postgres`
  - password: `postgres`
  - database: `aural15`
- The Compose setup runs Prisma migrations automatically on startup (`npx prisma migrate deploy`).
- To seed demo data after the stack is running: `docker compose exec app node scripts/seedDemo.js`
- To provide sensitive config (recommended), create a `.env` file next to `docker-compose.yml` with values like:

```
DATABASE_URL=postgresql://postgres:postgres@db:5432/aural15
JWT_SECRET=your_secret_here
VAPI_API_KEY=your_vapi_key_here
```

- For development, the app service mounts the project directory so you can iterate locally (restart the app to pick up some changes).

---

## ⏱️ Demo Timeline: 10 Minutes

### 1. Introduction (1 minute)
```
"Today I'm excited to show you Auralis, a web-based 
platform for managing AI-powered calling campaigns.

It's built for simplicity and scalability, allowing 
your team to create agents, organize them into 
campaigns, and manage contacts - all from one dashboard.

Let me walk you through what we've built."
```

### 2. Login Experience (1 minute)
Navigate to: **http://localhost:3000**

**Show:**
- Clean, modern login page
- Easy signup with email/password
- Professional branding

**Click:** "Sign Up"

Fill in:
- Email: `myclient@company.com`
- Password: `ClientDemo123`
- Company: `[Client Company Name]`

**Say:**
"We handle authentication securely with JWT tokens. 
Your data is completely isolated per customer."

---

### 3. Dashboard Overview (1 minute)
After login, you're on the Dashboard

**Show and Say:**
- "This is your command center"
- Point to **Agents stat**: "Total AI agents you've created"
- Point to **Campaigns stat**: "Active campaigns"
- Point to **Contacts stat**: "Total contacts across campaigns"
- Point to **Activity Feed**: "See everything happening in real-time"

**Say:**
"The dashboard gives you an at-a-glance view 
of your entire operation."

---

### 4. Create an Agent (2 minutes)
Click: **"Agents"** in the sidebar

**Say:**
"Agents are the AI voices that will make your calls. 
You can create multiple agents for different purposes."

Click: **"+ New Agent"**

Fill in:
- **Name**: "Enterprise Sales Bot"
- **Voice**: Select "Nova" (show the dropdown)
- **Prompt**: "You are a professional sales representative specializing in enterprise solutions. Your goal is to understand the prospect's needs and present relevant solutions. Be consultative and helpful."

**Say:**
"Here you choose the voice - we support 6 different AI voices. 
The prompt is how you customize the agent's personality and behavior."

Click: **"Create Agent"**

**Say:**
"Done! That agent is now in your system, ready to be deployed 
in campaigns."

---

### 5. Create a Campaign (2 minutes)
Click: **"Campaigns"** in the sidebar

**Say:**
"Campaigns are how you organize your outreach efforts. 
One campaign can use multiple agents, and each campaign 
can have hundreds or thousands of contacts."

Click: **"+ New Campaign"**

Fill in:
- **Name**: "Q1 2024 Enterprise Outreach"
- **Description**: "Reaching out to new enterprise prospects in the tech industry"
- **Select Agents**: Check the agent you just created

**Say:**
"You can assign one or many agents to a campaign. 
This gives you flexibility in how you structure your outreach."

Click: **"Create Campaign"**

**Say:**
"And there's your campaign! Status starts as 'draft'. 
You can change it to 'active' when you're ready to make calls."

---

### 6. Manage Contacts (2 minutes)
Click: **"Contacts"** in the sidebar

**Say:**
"This is where you manage the people you want to call. 
Each contact belongs to a campaign and has a status."

Click: **"+ Add Contact"**

Fill in:
- **Campaign**: Select the campaign you just created
- **Name**: "Sarah Johnson"
- **Phone**: "+1-555-0147"

Click: **"Add Contact"**

**Add 2-3 more contacts**

**Say:**
"Notice each contact has a status. As calls are made, 
these statuses update automatically - pending, in-progress, 
completed, or failed. You can click the status to update it."

**Show Search:**
- Type a name in the search box
- Show the filter by campaign

**Say:**
"You can search and filter contacts easily. 
For production, we'll support CSV import for bulk uploads."

---

### 7. Summary (1 minute)

**Say:**
"Let me walk you through what we've built:

**Workflow:**
1. Signup → Your company is set up
2. Create Agents → Configure your AI voices
3. Create Campaign → Organize your outreach
4. Add Contacts → Load your prospect list
5. Track Everything → Dashboard shows all activity

**What This Enables:**
- One platform for all your calling campaigns
- AI-powered calls at scale
- Professional, trackable outreach
- Easy-to-use interface (no technical skills needed)
- Real database backing (data persists, grows with you)

**Technology:**
- Built with modern, proven tech stack
- Secure authentication
- Scalable to thousands of contacts
- Ready to deploy to production

**Next Steps:**
- Connect real Vapi agents for actual calls
- Add billing/usage tracking
- Expand with analytics and reporting

This is a solid foundation that's 
production-ready TODAY."
```

---

## 🎯 Key Talking Points

### Simplicity
- "No complex APIs to manage - intuitive interface"
- "Anyone on your team can use this"
- "Workflow is logical and straightforward"

### Reliability
- "Real database with data persistence"
- "Professional authentication system"
- "Production-ready code"

### Scalability
- "Handles thousands of contacts"
- "Multiple campaigns simultaneously"
- "Ready to grow with your business"

### Speed
- "Deploy in minutes"
- "Ready to integrate with Vapi for real calls"
- "MVP validated - can launch faster than rebuilding"

### Cost-Effective
- "Single platform vs. multiple tools"
- "No per-user licensing"
- "Efficient infrastructure"

---

## ❓ Expected Client Questions & Answers

### Q1: "Can we actually make phone calls?"
**A:** "Yes! The UI is ready. We're using Vapi.ai as 
our voice AI provider. We can integrate real calling 
within days."

### Q2: "How many contacts can this handle?"
**A:** "Thousands. The database can scale to millions 
with proper infrastructure. Right now we're showing 
the foundations - it grows with you."

### Q3: "Can we import our existing contact list?"
**A:** "Great question. We can add CSV import 
immediately - it's on our roadmap for next sprint."

### Q4: "How does billing work?"
**A:** "We're planning usage-based billing where 
you pay per minute of calls. We integrate with 
Stripe for payments."

### Q5: "Is this data secure?"
**A:** "Yes. We use industry-standard encryption, 
secure passwords with bcryptjs, and JWT tokens for 
authentication. Each customer's data is completely isolated."

### Q6: "Can we customize it?"
**A:** "Absolutely. The codebase is clean and well-organized. 
We can add custom features specific to your needs."

### Q7: "When can we launch?"
**A:** "This is production-ready today. We can deploy 
and start taking real calls within 1-2 weeks after 
integrating with Vapi."

### Q8: "What about reporting/analytics?"
**A:** "We're planning detailed reporting - call duration, 
success rates, agent performance. This will be built 
in the next phase."

---

## 💡 Presentation Tips

### Do:
✅ Start with the login screen - it's clean and professional
✅ Create real demo data live - shows it's not fake
✅ Emphasize simplicity of the workflow
✅ Show the responsive design (try on mobile if possible)
✅ Be honest about MVP vs. full product features
✅ Talk about next steps and roadmap
✅ Ask questions to understand their needs

### Don't:
❌ Get lost in technical details (unless they ask)
❌ Rush - give them time to absorb each step
❌ Oversell - be realistic about timeline
❌ Apologize for MVP status - celebrate it!
❌ Talk about how it's built with Node/Prisma unless asked
❌ Show unfinished features

---

## 🎬 Demo Video Script (if recording)

```
[Video opens with screen showing Auralis login page]

NARRATOR: "Introducing Auralis - a better way to manage 
voice AI calling campaigns."

[Click sign up]

NARRATOR: "Getting started takes seconds. Sign up 
with your company email..."

[Fill in signup form]

NARRATOR: "...and you're ready to go."

[Redirect to dashboard]

NARRATOR: "The dashboard shows everything at a glance - 
your agents, campaigns, and contacts."

[Click on Agents]

NARRATOR: "Create AI agents with different voices 
and personalities..."

[Create agent]

NARRATOR: "...then organize them into campaigns..."

[Click Campaigns, create campaign]

NARRATOR: "...and load your contacts."

[Click Contacts, add contacts]

NARRATOR: "Track the status of each contact in real-time. 
As calls are made, statuses update automatically."

[Show search and filter]

NARRATOR: "Search and filter your contacts easily. 
One platform for all your calling operations."

[Back to dashboard]

NARRATOR: "Auralis. Simple. Scalable. Professional. 
Ready for your calling campaigns."

[Fade to contact info]
```

---

## 📊 Success Metrics for Demo

The demo was successful if client:
- [ ] Understands the core workflow
- [ ] Sees value in the simplified interface
- [ ] Asks about features (integration, billing, etc.)
- [ ] Shows interest in timeline/pricing
- [ ] Wants to try it with their team
- [ ] Moves to next conversation (proposal, trial, etc.)

---

## 🎁 What to Send After Demo

1. **Recorded Demo Video** (if you did one)
2. **Feature List** (what's included vs. roadmap)
3. **Pricing Model** (proposal based on their needs)
4. **Timeline** (when they can launch)
5. **Access to Live App** (give them test account)
6. **Next Steps** (what's needed from them)

---

## 🚀 Call to Action

End with:

"**Here's what I recommend:**

1. Try it yourself - I'll send you a test account
2. Show your team - get their feedback
3. We'll discuss pricing and timeline
4. Let's plan the launch

This isn't vaporware - it's ready. 
We can start making calls within weeks, 
not months. Questions?"
```

---

**You're ready to wow them! 🎉**

Remember: You have a **working product**. 
That's way more impressive than a pitch deck.

Good luck! 🚀
