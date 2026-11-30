# Abdul Khalek Chotpoti Fuchka Restaurant

Bengali-first restaurant website foundation built with Next.js App Router, React, TypeScript and Tailwind CSS.

## Getting started
1. Install Node.js 20 or later.
2. Run npm install.
3. Copy .env.example to .env.local and add the Supabase URL and public key.
4. Run npm run dev and open http://localhost:3000.

## Current status
- Responsive Bengali-first public website foundation with home, menu, offers, about, contact and order-tracking information pages.
- Menu categories and product names are based on the supplied brief.
- Prices are intentionally omitted until the owner confirms the latest approved menu.
- Supabase dependencies and environment template are prepared; backend client wiring, admin, checkout, payments and secure order tracking are not yet implemented.
- Never expose the Supabase service-role key in browser/client code.

## Deployment
Deploy through Vercel after configuring environment variables and completing backend integration, automated tests and a production security review.