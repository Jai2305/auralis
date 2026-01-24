# Auralis MVP - Quick Reference

## 🚀 Quick Start (5 minutes)

### Windows PowerShell
```powershell
# Navigate to project
cd x:\OpenSource\Aural15

# Run setup (one time only)
.\setup.bat

# Start application
.\start.bat
```

Then open: **http://localhost:3000**

---

## 📋 First Time Setup Checklist

- [ ] PostgreSQL installed and running
- [ ] `.env` file created with DATABASE_URL
- [ ] `npm install` completed
- [ ] Database migrated with `npx prisma migrate dev --name init`
- [ ] Server started with `npm start`

---

## 🎯 Demo Workflow for Clients

### 1. **Sign Up (30 seconds)**
   - Navigate to http://localhost:3000
   - Click "Sign Up"
   - Email: `your@email.com`
   - Company: `Your Company Name`
   - Password: Any password

### 2. **Create an Agent (1 minute)**
   - Click "Agents" in sidebar
   - Click "+ New Agent"
   - Name: "Sales Bot"
   - Voice: "Nova"
   - Prompt: "You are a professional sales representative..."
   - Click "Create Agent"

### 3. **Create a Campaign (1 minute)**
   - Click "Campaigns" in sidebar
   - Click "+ New Campaign"
   - Name: "Q1 Sales Outreach"
   - Select the agent you just created
   - Click "Create Campaign"

### 4. **Add Contacts (2 minutes)**
   - Click "Contacts" in sidebar
   - Click "+ Add Contact"
   - Campaign: Select the campaign you created
   - Name: "John Smith"
   - Phone: "+1-555-0123"
   - Click "Add Contact"
   - Repeat for 3-5 more contacts

### 5. **Show Dashboard**
   - Click "Dashboard"
   - Show statistics (Total Agents, Campaigns, Contacts, Active)
   - Point out the Recent Activity section

---

## 💻 Database Commands

```powershell
# View database in interactive browser
npx prisma studio

# Create new migration
npx prisma migrate dev --name description

# Apply migrations
npx prisma db push

# Reset database (deletes all data!)
npx prisma migrate reset

# Generate Prisma client
npx prisma generate
```

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `server.js` | Main Express server |
| `public/index.html` | Login/Signup page |
| `public/dashboard.html` | Dashboard page |
| `public/agents.html` | Agents management |
| `public/campaigns.html` | Campaigns management |
| `public/contacts.html` | Contacts management |
| `prisma/schema.prisma` | Database schema |
| `routes/auth.js` | Authentication API |
| `routes/agents.js` | Agents API |
| `routes/campaigns.js` | Campaigns API |
| `routes/contacts.js` | Contacts API |
| `.env` | Configuration (DO NOT commit) |

---

## 🔧 Troubleshooting

### "Cannot connect to database"
```powershell
# Make sure PostgreSQL is running
# Check DATABASE_URL in .env is correct
# Test connection:
psql -U postgres -d auralis
```

### "Port 3000 in use"
```powershell
# Change PORT in .env to 3001
# OR kill process:
Get-Process node | Stop-Process
```

### "Module not found"
```powershell
# Reinstall dependencies
rm -r node_modules
npm install
```

### "Prisma migration failed"
```powershell
# Reset database
npx prisma migrate reset
npx prisma migrate dev --name init
```

---

## 📊 Data Models

### User
- id, email, passwordHash, createdAt, updatedAt

### Customer
- id, userId, name, createdAt, updatedAt

### Agent
- id, customerId, name, prompt, voice, vapiAgentId, createdAt, updatedAt

### Campaign
- id, customerId, name, description, status, createdAt, updatedAt

### Contact
- id, customerId, campaignId, name, phone, status, createdAt, updatedAt

---

## 🔐 Security Notes

- JWT tokens stored in localStorage (frontend)
- Passwords hashed with bcryptjs
- Bearer token required for all API requests (except /api/auth)
- Change JWT_SECRET in production
- Use HTTPS in production

---

## 📝 API Examples

### Create Agent
```bash
curl -X POST http://localhost:3000/api/agents \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Bot","voice":"nova","prompt":"..."}'
```

### Get Contacts
```bash
curl http://localhost:3000/api/contacts \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Update Contact Status
```bash
curl -X PUT http://localhost:3000/api/contacts/CONTACT_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'
```

---

## 🎨 Customization

### Change Colors
Edit `public/styles.css` - modify CSS variables:
```css
--primary-color: #6366f1;      /* Main color */
--secondary-color: #8b5cf6;    /* Secondary */
--danger-color: #ef4444;       /* Danger/Delete */
```

### Add New Pages
1. Create `public/newpage.html`
2. Add link to sidebar in all pages
3. Add route in `server.js` if needed

### Modify Database Schema
1. Edit `prisma/schema.prisma`
2. Run: `npx prisma migrate dev --name description`

---

## 📦 Deployment

### Heroku (Free tier)
```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Deploy
git push heroku main
```

### Environment Variables (Production)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Strong secret key (min 32 chars)
- `PORT` - Usually 3000 or provided by host
- `NODE_ENV` - Set to "production"

---

## 🎯 Client Presentation Tips

1. **Show Clean UI First**
   - Login page is modern and professional
   - Dashboard gives instant overview

2. **Demonstrate Core Features**
   - Create agent (show voice options)
   - Create campaign (show multi-agent support)
   - Add contact (show real-time updates)

3. **Highlight Workflow**
   - Sign up → Create agents → Create campaign → Add contacts → Launch
   - Data persists in database
   - Tracks status in real-time

4. **Show Search & Filter**
   - Contact search
   - Campaign filtering
   - Status tracking

5. **Mention Scalability**
   - Can handle thousands of contacts
   - Multiple campaigns per customer
   - Real-time status updates

---

## 📞 Support

For issues or questions:
1. Check SETUP_GUIDE.md for detailed setup
2. Review API endpoints in routes/
3. Check Prisma documentation
4. Review .env configuration

---

**Version**: 0.1.0 MVP  
**Last Updated**: January 2026  
**Status**: Ready for Client Demo ✅
