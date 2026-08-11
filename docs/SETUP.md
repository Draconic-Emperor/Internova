# Internova Setup Guide

## Prerequisites

- Node.js 20+
- npm 10+
- Supabase account

## Step-by-step

### 1. Install dependencies

```bash
npm install
```

### 2. Create Supabase project

1. Go to https://supabase.com/dashboard
2. New project → choose region closest to Kenya (e.g. eu-west-1 or ap-southeast)
3. Wait for provisioning

### 3. Run database migration

1. Open SQL Editor in Supabase
2. Paste entire contents of `supabase/migrations/001_initial_schema.sql`
3. Run

### 4. Configure Auth

1. Authentication → Providers → Email (enable)
2. Optionally enable Google / Magic Link
3. Set Site URL to `http://localhost:3000` for dev

### 5. Storage buckets

Create buckets:
- `avatars` (public)
- `cvs` (private)
- `logos` (public)
- `documents` (private)

### 6. Environment

```bash
cp .env.example .env
```

Fill in:
```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

### 7. Start

```bash
npm run dev
```

### 8. Seed data (optional)

Insert sample institutions, opportunities via SQL Editor after creating test users.
