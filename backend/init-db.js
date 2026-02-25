import 'dotenv/config';

async function createTable() {
    console.log("Creating users table in Supabase...");

    const supabaseUrl = process.env.SUPABASE_URL;
    // We must use the Service Role Key to execute DDL (schema changes) via REST. 
    // If not available, we can't do it via REST directly. Let's try with the anon key via an RPC call if they set it up, but typically DDL requires dashboard or postgres connection.
    const supabaseKey = process.env.SUPABASE_ANON_KEY;

    // Because Supabase's auto-generated REST API only exposes CRUD operations for *existing* tables,
    // we cannot send a "CREATE TABLE" query using just the anon key via their standard REST API.
    // To create tables programmatically without the Postgres connection string directly, we have to use postgres itself or dashboard.

    // We will attempt to give the user the exact SQL string for their dashboard, or if they have the pg connection string, we can use pg package.

    console.log("Error: The Supabase REST API (anon key) only supports Data Manipulation (CRUD) on existing tables.");
    console.log("To create tables, you must execute Data Definition Language (DDL) queries (like CREATE TABLE).");
    console.log(`
Please run this SQL query in your Supabase SQL Editor:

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

-- Turn on Row Level Security (RLS) but allow anonymous/authenticated access for now so your backend works:
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all for users" ON public.users FOR ALL USING (true) WITH CHECK (true);
`);

}

createTable();
