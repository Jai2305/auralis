# Auralis MVP

A web-based voice AI campaign management platform built with Node.js, Express, Prisma, and PostgreSQL.

## Quick Start

### Prerequisites

- Node.js (v14+)
- PostgreSQL (v12+)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd auralis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your database URL:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/auralis"
   JWT_SECRET="your-secret-key-change-in-production"
   PORT=3000
   ```

4. **Setup Database**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start the server**
   ```bash
   npm start
   ```

   The application will be available at: `http://localhost:3000`

## Project Structure

```
auralis/
├── public/              # Frontend files
│   ├── index.html       # Login/Signup page
│   ├── dashboard.html   # Main dashboard
│   ├── agents.html      # Agent management
│   ├── campaigns.html   # Campaign management
│   ├── contacts.html    # Contact management
│   ├── styles.css       # Global styles
│   └── app.js           # Frontend utilities
├── routes/              # API routes
│   ├── auth.js          # Authentication endpoints
│   ├── agents.js        # Agent CRUD endpoints
│   ├── campaigns.js     # Campaign CRUD endpoints
│   └── contacts.js      # Contact CRUD endpoints
├── middleware/          # Express middleware
│   └── authMiddleware.js # JWT verification
├── prisma/              # Database
│   └── schema.prisma    # Data models
├── server.js            # Express server
├── package.json         # Dependencies
└── .env.example         # Environment template
```

## Features (MVP)

### ✅ Implemented

- **Authentication**
  - Signup with email/password
  - Login with JWT tokens
  - Secure token storage in localStorage

- **Dashboard**
  - Overview of agents, campaigns, contacts
  - Active campaigns count
  - Recent activity feed

- **Agents**
  - Create AI voice agents
  - Configure voice and system prompt
  - List all agents
  - Delete agents

- **Campaigns**
  - Create campaigns with multiple agents
  - Set campaign status (draft/active/paused/completed)
  - View campaign details
  - Delete campaigns

- **Contacts**
  - Add contacts to campaigns
  - Manage contact information (name, phone)
  - Track contact status (pending/in-progress/completed/failed)
  - Search and filter contacts
  - Update contact status

### 🚀 Future Features

- CSV import for contacts
- Call recording and playback
- Advanced analytics
- Billing integration
- Real Vapi agent integration
- Multi-user workspaces
- Agent performance metrics

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user

### Agents
- `GET /api/agents` - Get all agents
- `GET /api/agents/:id` - Get single agent
- `POST /api/agents` - Create agent
- `PUT /api/agents/:id` - Update agent
- `DELETE /api/agents/:id` - Delete agent

### Campaigns
- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get single campaign
- `POST /api/campaigns` - Create campaign
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

### Contacts
- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get single contact
- `GET /api/contacts/campaign/:campaignId` - Get contacts by campaign
- `POST /api/contacts` - Create contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL, Prisma ORM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs for password hashing

## Development

### Running in watch mode
```bash
npm run dev
```

### Database migrations
```bash
npx prisma migrate dev
npx prisma studio  # Interactive DB browser
```

## Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Generate a strong `JWT_SECRET`
3. Use a managed PostgreSQL instance
4. Enable HTTPS
5. Set up proper CORS policies
6. Configure rate limiting

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
