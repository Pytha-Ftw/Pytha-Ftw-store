PYTHA FTW WEBSITE — MOBILE & ACCOUNT UPDATE

INCLUDED
- Responsive mobile-first catalogue with 2 product cards per row on phones.
- Live search across product names, categories, tags and denominations; closest name matches are prioritised.
- Glass-effect capsule category filters and product cards.
- Google Play artwork on all 10 Google Play denomination cards.
- Weekly membership artwork on all 6 weekly bundle cards.
- Monthly membership artwork on all 6 monthly bundle cards.
- BGMI UC artwork enquiry panel. No BGMI price has been invented; ask on WhatsApp for current pricing.
- Larger bold product prices.
- Add-to-cart becomes inline minus / quantity / plus controls after adding.
- Cart drawer has quantity increase/decrease controls; no side-arrow control.
- Account interface with Forgot Password flow.
- Purchase history and Total Spent (paid orders only).
- WhatsApp cart order request.
- SEO files and Open Graph/Twitter metadata retained.

IMPORTANT BACKEND STATUS
This is a frontend and Supabase starter. It is not fully connected until you configure a Supabase project.
- config.js still has placeholder Supabase URL and anon key.
- Forgot Password requires deployment of supabase/functions/request-password-reset and configuration of its secrets.
- Password reset email delivery uses Resend; verify a sending domain and set RESET_FROM_EMAIL.
- Purchase history requires running supabase-schema.sql in Supabase.
- Current login uses a synthetic email alias derived from the mobile number; it does not prove phone ownership. Use a verified identity flow for production.
- Never place the Supabase service-role key in config.js or public GitHub files.
- Pending WhatsApp orders do not count toward Total Spent. Only records with payment_status='paid' count.
- Payment status must only be changed by a trusted admin/server-side process.
- Automatic payment verification and invoice issuance are not included in this update.

PRODUCT IMAGES
- Google Play poster: every Google Play denomination.
- Purple W poster: every weekly membership bundle.
- Yellow M poster: every monthly membership bundle.
- BGMI UC poster: enquiry panel only, because no BGMI UC price list was supplied.

DEPLOY TO GITHUB
1. Download and extract this ZIP.
2. Open your existing Pytha-ftw-store repository.
3. Upload the CONTENTS of the pytha-ftw-v2 folder into the repository root, including assets and supabase folders.
4. Replace old files if prompted. Do not delete your repository.
5. Commit to main and keep GitHub Pages set to main / (root).
6. Test mobile layout, search, quantity controls and WhatsApp ordering.

SUPABASE SETUP
1. Create/open your Supabase project.
2. Run supabase-schema.sql in SQL Editor.
3. Put the Project URL and anon/public key in config.js.
4. Deploy supabase/functions/request-password-reset.
5. Set Edge Function secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_URL, RESEND_API_KEY, RESET_FROM_EMAIL.
6. Add your live website URL to Supabase Auth redirect URLs.
7. Test signup, login, password recovery and purchase history before launch.

Never ask customers for their Google, Free Fire or other account passwords or OTPs. Collect only details strictly needed by an authorised membership claim process.
