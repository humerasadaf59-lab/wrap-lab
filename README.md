# Spicy Bites Food Point — Full-stack website

A standalone restaurant website inspired by the supplied Spicy Bites Food Point TikTok video. It is a separate project and is not connected to Orange Food Expert or BD Food Point.

## Included
- Responsive premium storefront with orange / charcoal / cream visual identity
- Menu category filters and product cards
- Interactive cart, quantity controls and WhatsApp checkout
- Order API route with optional Supabase persistence
- Basic private admin order workspace at `/admin` to view recent orders and update statuses
- Supabase SQL schema and Vercel-ready Next.js app

## Business information used
- Name: Spicy Bites Food Point
- Contact shown in supplied profile: `03220070573`
- Pizza Shawarma price visible in supplied video: `Rs. 150`
- Other product prices, exact street address and opening hours were not reliably readable, so the site says “Ask for price” and asks customers to confirm hours/address. Update these after the owner confirms them.

## Run locally
Requires Node.js 18.17+ and npm.

```bash
npm install
copy .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## WhatsApp
The default number is configured as `923220070573` in `.env.example`. Change `NEXT_PUBLIC_WHATSAPP_NUMBER` if the owner confirms a different WhatsApp number. Use country code with no plus sign or spaces.

## Enable database orders
1. Create a Supabase project.
2. Open the SQL Editor and run `supabase-schema.sql`.
3. Copy the project URL to `NEXT_PUBLIC_SUPABASE_URL`.
4. Copy the service-role key to `SUPABASE_SERVICE_ROLE_KEY`. Keep it server-only; never prefix it with `NEXT_PUBLIC_`.
5. Set a strong random `ADMIN_API_KEY`.
6. Restart the dev server or redeploy.

Without Supabase configured, WhatsApp ordering still works; the API responds in WhatsApp-only mode and does not permanently store orders.

## Admin
Visit `/admin`, enter the exact `ADMIN_API_KEY` value set in the server environment, and load orders. This is a starter shared-key admin gate. For a public production launch, replace it with Supabase Auth and role-based access, add rate limiting, audit logs, and server-side price calculation from a trusted product table.

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. Import that repository into Vercel.
3. Add the environment variables listed above in Vercel Project Settings → Environment Variables.
4. Deploy.

## Before launch checklist
- Confirm the business phone and WhatsApp number.
- Add the exact address, Google Maps location, opening hours and delivery coverage.
- Confirm all menu names, current prices, sizes and availability.
- Replace the illustrative emoji artwork with the restaurant's own high-quality food photography.
- Test a complete WhatsApp order on a real phone.
- Configure Supabase and a strong admin key if order storage/admin management is needed.
