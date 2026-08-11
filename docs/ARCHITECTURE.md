# Internova Architecture

## System Overview

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  React SPA  │────▶│   Supabase   │────▶│  PostgreSQL     │
│  (Vercel)   │     │  Auth/API    │     │  + RLS Policies │
└─────────────┘     │  Storage     │     └─────────────────┘
                    │  Edge Fn     │
                    └──────────────┘
```

## Auth Flow

1. User signs up → `auth.users` created
2. Trigger `handle_new_user` inserts into `profiles`
3. Client inserts into `students` or `employers`
4. RLS policies enforce access based on `auth.uid()` and role

## Match Score Algorithm

```
score = (matching_skills / required_skills) * 80
if course matches preferred_courses: score += 20
else: score += 10
return min(100, score)
```

## Role Hierarchy

- **student**: manage own profile, apply, view opportunities
- **employer**: manage company, post/manage opportunities, view applicants
- **institution**: verify students, view progress reports
- **admin**: full access (via service role)

## Performance

- Code-split by route and vendor chunks
- Lazy-loaded pages
- Indexed queries on county, industry, type, status
- Trigram indexes for full-text search
- CDN via Vercel Edge Network
