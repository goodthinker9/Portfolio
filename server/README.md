# Portfolio Backend — Khalid Mohammed

Node.js + Express backend that:
- Stores contact messages in **Supabase**
- Sends email notifications via Gmail when someone fills the contact form

## Setup

### 1. Configure environment
Copy `.env.example` to `.env` and fill in your values. Get the Project URL and anon/public key from **Supabase → Project Settings → API**:

```
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=your-anon-or-publishable-key

EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password   ← NOT your real password, see below
EMAIL_TO=khalid@example.com          ← where you want to receive messages
```

### 2. Gmail App Password
You must use an **App Password**, not your Gmail password:
1. Go to [Google Account](https://myaccount.google.com)
2. Security → 2-Step Verification → App Passwords
3. Create one for "Mail" → copy the 16-char password into `EMAIL_PASS`

### 3. Install & Run
```bash
npm install
npm start          # production
npm run dev        # development (auto-reload with nodemon)
```

The server starts on **http://localhost:5000**

## API Endpoints

| Method | Endpoint         | Description                        |
|--------|------------------|------------------------------------|
| GET    | /api/health      | Health check                       |
| POST   | /api/contact     | Submit contact form (saves + email)|
| GET    | /api/messages    | List all received messages (admin) |

## Database
Create a `messages` table in Supabase with the columns used by the API: `id`, `name`, `email`, `subject`, `message`, and `created_at`. The server checks that the table is reachable at startup; it does not create it automatically.
