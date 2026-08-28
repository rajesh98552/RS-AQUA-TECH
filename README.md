# RS AQUA TECH Premium Platform

A production-oriented React + Supabase foundation for RS AQUA TECH.

## Business
- RS AQUA TECH
- Owner: RAJESH R
- Phone/WhatsApp: 8344264910
- Address: No.25, Sundrambal Nagar, Acharya Complex, Velayuthampalayam, Karur - 639117
- UPI: rajeshftr98-5@oksbi

## Run locally
1. Install Node.js 18+.
2. `npm install`
3. Copy `.env.example` to `.env`
4. Add your Supabase URL and anon key.
5. Run the SQL in `supabase/schema.sql` in Supabase SQL Editor.
6. Create an owner account in Supabase Auth and add its UUID to `profiles` with role `owner`.
7. `npm run dev`

## Deploy
Build with `npm run build`. Deploy the `dist` folder to a static host such as Cloudflare Pages. Keep Supabase credentials in environment variables.

## Important production work
This repository provides the public site, real Supabase foundation, secure owner authentication, product reading, service booking insertion, server-side order total calculation and owner dashboard foundation.

Before claiming the system fully production-ready, complete:
- full CRUD screens for every owner module
- storage bucket + secure media policies
- service completion transaction and reminder scheduler
- payment submission/verification UI
- invoice/quotation PDF generation
- WhatsApp Business Cloud API Edge Functions + templates
- scheduled reminder job
- audit triggers for all sensitive mutations
- automated tests and end-to-end tests
- final RLS review
- domain, SEO, analytics and monitoring configuration

Do not place WhatsApp tokens, service-role keys, payment secrets or other secrets in frontend environment variables.
