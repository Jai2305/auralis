# Auralis - MVP Setup Guide

## For Windows Users

### Step 1: Install PostgreSQL

1. Download from: https://www.postgresql.org/download/windows/
2. Run the installer
3. Set password for `postgres` user
4. Keep port as 5432
5. Skip stack builder at the end

### Step 2: Create Database

Open PowerShell and connect to PostgreSQL:

```powershell
psql -U postgres
```

Create the database:
```sql
CREATE DATABASE auralis;
\q
```

### Step 3: Install Node.js

Download from: https://nodejs.org/ (LTS version recommended)

### Step 4: Clone & Setup Auralis

```powershell
# Navigate to your project folder
cd x:\OpenSource\Aural15

# Install dependencies
npm install

# Create .env file
Copy-Item .env.example .env

# Edit .env and add:
# DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/auralis"
# JWT_SECRET="your-super-secret-key-12345"
# PORT=3000

# Setup database
npx prisma migrate dev --name init

# Start the application
npm start
```

The app will be available at: http://localhost:3000

### Step 5: Test It Out

1. **Create an account**
   - Email: test@example.com
   - Password: TestPassword123
   - Company: My Test Company

2. **Create an Agent**
   - Name: Sales Bot
   - Voice: alloy
   - Prompt: You are a friendly sales representative...

3. **Create a Campaign**
   - Name: Q1 Outreach
   - Select the agent you created

4. **Add Contacts**
   - Name: John Smith
   - Phone: +1-555-0123

## Demo Credentials (After Setup)

- **Email**: demo@example.com
- **Password**: DemoPass123
- **Company**: Demo Company

## Troubleshooting

### "Cannot connect to database"
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Run: `psql -U postgres` to verify access

### "Port 3000 already in use"
- Change PORT in .env to 3001 or 3002
- Or kill the process using port 3000

### "Module not found"
- Run `npm install` again
- Delete node_modules: `rmdir /s node_modules`

### "Prisma migration fails"
- Run: `npx prisma migrate reset` (this will delete all data)
- Then: `npx prisma migrate dev --name init`

## Client Presentation Tips

1. **Show the Dashboard First**
   - Display the clean interface and statistics

2. **Create an Agent**
   - Demonstrate voice selection and prompt configuration

3. **Create a Campaign**
   - Show how easy it is to group agents

4. **Add Sample Contacts**
   - Demonstrate the contact management UI

5. **Highlight the Features**
   - Authentication system
   - Data persistence
   - Clean, professional UI

## Next Steps for Production

1. **Vapi Integration**
   - Get Vapi API key from https://www.vapi.ai
   - Add real agent creation via Vapi API

2. **Email Verification**
   - Add email confirmation for signups

3. **Billing**
   - Integrate Stripe or similar payment processor

4. **Advanced Features**
   - CSV import for bulk contact loading
   - Call recording and playback
   - Analytics dashboard

## Commands Reference

```powershell
# Start development server
npm start

# Install dependencies
npm install

# Update Prisma schema
npx prisma migrate dev --name description

# View database in browser
npx prisma studio

# Generate fresh database
npx prisma migrate reset

# Check database schema
npx prisma db push
```

## File Locations

- **Frontend**: `x:\OpenSource\Aural15\public\`
- **Backend**: `x:\OpenSource\Aural15\routes\`
- **Database Schema**: `x:\OpenSource\Aural15\prisma\schema.prisma`
- **Server Config**: `x:\OpenSource\Aural15\server.js`
- **Environment**: `x:\OpenSource\Aural15\.env`

Good luck! 🚀
