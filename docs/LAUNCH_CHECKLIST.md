# Internova Launch Checklist

## Before soft launch (private beta)

### 1. Supabase
- [ ] Create project at console.supabase.com (region: closest to Kenya)
- [ ] Run `001_initial_schema.sql` in SQL Editor
- [ ] Run `002_seed_and_helpers.sql`
- [ ] Enable Email auth (Authentication → Providers)
- [ ] Set Site URL + Redirect URLs to your domain / localhost:3000
- [ ] Create storage buckets: `avatars`, `cvs`, `logos`, `documents`
- [ ] Copy URL + anon key to `.env`

### 2. Environment
```bash
cp .env.example .env
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...
```

### 3. Test critical paths
- [ ] Student register → profile → browse → apply
- [ ] Employer register → post opportunity → see applications
- [ ] Application status update
- [ ] Mobile layout check

### 4. Deploy (Vercel)
```bash
npm run build
npx vercel --prod
```
- [ ] Add env vars in Vercel dashboard
- [ ] Custom domain (e.g. internova.co.ke)
- [ ] HTTPS confirmed

### 5. Legal & trust
- [ ] Privacy + Terms pages live
- [ ] Contact email monitored
- [ ] Soft-launch invite list (universities + 5–10 employers)

## Post-launch (public)
- [ ] Email notifications (Supabase hooks or Resend)
- [ ] CV upload via Storage
- [ ] Institution verification flow
- [ ] M-PESA for premium employer plans
- [ ] Analytics (Plausible / PostHog)
- [ ] Error monitoring (Sentry)

## Go-live definition (MVP)
A real launch means:
1. Real users can sign up
2. Employers can post real jobs
3. Students can apply
4. Applications are tracked
5. Data is stored securely with RLS
