# Knowledge Graph Builder - Backend

This is the backend service for the Knowledge Graph Builder application. It provides an API for user authentication (JWT), user profile management, profile picture uploads via Cloudinary, and uses Supabase (PostgreSQL) as the database.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs
- **File Uploads**: Cloudinary & Multer
- **Email Service**: Nodemailer

## Prerequisites
- Node.js (v18+ recommended)
- A Supabase project
- A Cloudinary account
- An email account for sending verification OTPs (e.g., Gmail with App Passwords)

## Setup Instructions

### 1. Install Dependencies
Run the following command in the `backend` directory to install all required packages:
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the `backend` root directory. Use the following template and replace the placeholder values with your actual credentials:

```env
# Server Configuration
PORT=5000
FRONTEND_URL=http://localhost:5173

# Supabase Postgres Connection
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# JWT Authorization
JSON_WEB_TOKEN_SECRET_KEY="your_secret_key"
SECRET_KEY_ACCESS_TOKEN=your_access_token_secret
SECRET_KEY_REFRESH_TOKEN=your_refresh_token_secret

# Nodemailer Email Verification (e.g., Gmail App Passwords)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Cloudinary - Image Uploads
CLOUDINARY_CONFIG_CLOUD_NAME=your_cloud_name
CLOUDINARY_CONFIG_API_KEY=your_api_key
CLOUDINARY_CONFIG_API_SECRET=your_api_secret
```

### 3. Database Initialization
This project requires a `users` table in your Supabase `public` schema. Open your Supabase Dashboard, navigate to the **SQL Editor**, and run the following query:

```sql
CREATE TABLE public.users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT,
    mobile TEXT,
    avatar TEXT,
    role TEXT DEFAULT 'user',
    verify_email BOOLEAN DEFAULT false,
    signup_with_google BOOLEAN DEFAULT false,
    otp TEXT,
    otp_expires TIMESTAMPTZ,
    refresh_token TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS) but allow anonymous/authenticated backend access:
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all for users" ON public.users FOR ALL USING (true) WITH CHECK (true);
```

### 4. Running the Server
You can start the backend server using Node:
```bash
node index.js
```
The server will start on `http://localhost:5000` (or your configured `PORT`).
