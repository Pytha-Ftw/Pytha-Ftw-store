PYTHA FTW REDESIGN — STARTER PACKAGE

WHAT THIS PACKAGE DOES
- Replaces the basic catalogue with a responsive, MODX-inspired digital storefront.
- Includes your 22 listed membership and Google Play products as separate cards.
- Includes category filters, search, cart, customer login UI and WhatsApp order request.
- WhatsApp message contains customer details, products, quantities and estimated total.
- Includes a Supabase SQL starter schema for customer orders.

IMPORTANT LIMITATIONS — READ BEFORE PUBLISHING
This is a frontend + backend starter, not a fully connected production store.
1. The WhatsApp ordering flow is implemented. It opens WhatsApp with the cart details.
2. Supabase URL and anon key are placeholders in config.js. Accounts/order storage will not work until configured.
3. The current account UI maps the mobile number to a synthetic email for Supabase password auth. It does NOT verify phone ownership. Do not use the same password elsewhere.
4. Do not expose a Supabase service-role key in browser files.
5. QR payment and final invoice-after-payment are NOT enabled in this starter. They must be added with a secure server-side/admin payment-verification step. A QR code alone never proves payment.
6. There is no admin dashboard yet. Payment status must not be customer-editable.
7. Business email is blank because none was provided. Add it later in config.js and index.html.
8. Confirm all prices and legal permission to resell each code/membership before enabling sales. Membership claims may require customer account details, but never request or store passwords/OTPs.

PRODUCTS
Products and prices were transcribed from your posters:
- 6 weekly membership bundles
- 10 Google Play code denominations
- 6 monthly membership bundles
Please verify every item, especially the weekly 20-pack shown as ₹2,945.

DEPLOY TO GITHUB PAGES
1. Download and unzip the package.
2. Open your GitHub repository Pytha-ftw-store.
3. Upload/replace the files in the repository root (index.html, styles.css, config.js, products.js, app.js, policies.html, supabase-schema.sql, README.txt).
4. Commit changes to main.
5. Open Settings > Pages and keep Deploy from a branch, main, /(root).
6. Wait for deployment, then refresh https://pytha-ftw.github.io/Pytha-ftw-store/

NEXT REQUIRED BACKEND WORK
1. Create a Supabase project.
2. Run supabase-schema.sql in SQL Editor.
3. Configure authentication and review phone/password alias approach.
4. Put only the Project URL and anon/public key into config.js.
5. Build secure admin-only payment verification, UPI QR creation and PDF invoice issuance before accepting online payments.

Never ask customers for OTPs or account passwords. Never mark an order paid based only on a screenshot or QR scan; verify the actual credit in your account.
\n\nSEO FILES ADDED\n- sitemap.xml: XML sitemap for the homepage and policies page.\n- llms.txt: plain-language summary of the store for AI systems.\n- robots.txt: allows crawling and points crawlers to the sitemap.\n- og-image.png: 1200x630 social preview image.\n- index.html: Open Graph, Twitter Card, description, canonical and robots meta tags.\n\nIMPORTANT: These files currently use https://pythaftw.in as the canonical domain. If your live website uses a different domain, replace that domain in sitemap.xml, robots.txt, llms.txt and index.html before publishing. Upload all files to the website root.\n
VERSION 2 UPDATE
- Added supplied Google Play, weekly membership, monthly membership and BGMI UC artwork in /assets.
- Mobile search is visible; mobile catalogue is fixed at two product cards per row.
- Product cards use category artwork, bold prices and no extra side-arrow order button.
- Cart has quantity increase/decrease controls.
- Added account purchase history and total spent (paid orders only).
- Added forgot-password UI and Edge Function for recovery email delivery.

IMPORTANT BACKEND SETUP FOR PASSWORD RECOVERY
1. Run supabase-schema.sql in Supabase SQL Editor.
2. Deploy supabase/functions/request-password-reset as a Supabase Edge Function.
3. Set Edge Function secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_URL, RESEND_API_KEY, RESET_FROM_EMAIL.
4. Configure a verified sender/domain in Resend. The reset link is delivered to the recovery email saved at signup.
5. Enable the Supabase Auth PASSWORD_RECOVERY redirect to your live site URL.
6. Configure Supabase Auth email confirmation OFF for this prototype's phone-alias/password login. This means phone ownership is not verified. A secure production implementation should verify phone ownership or use a verified recovery email before account activation.
7. Update config.js with your Supabase project URL and anon/public key. Never put the service-role key in config.js.

PURCHASE HISTORY
- Customer order history appears only for the logged-in customer.
- Total Spent sums orders where payment_status is exactly 'paid'.
- Marking an order paid must be done only by a trusted admin/payment verification workflow. Do not let customers edit payment status.

PRODUCT IMAGE NOTE
- Google Play image is used on every Google Play denomination.
- Weekly and monthly supplied artwork is used on all corresponding membership packs.
- BGMI UC artwork is included in assets for the BGMI UC category, but no BGMI UC price/product was invented because no price list was supplied.


VERSION 3 — IMAGE + SEARCH + MOBILE POLISH
- Included the four supplied images in assets/: Google Play, weekly membership, monthly membership and BGMI UC.
- Google Play image appears on every Google Play denomination; weekly/monthly images appear on every matching membership bundle.
- BGMI UC has an enquiry section with its supplied image. No BGMI UC price was invented because no price list was supplied.
- Search filters product names, categories, tags and denominations while typing; clear-search control added.
- Mobile product grid is locked to two columns. Prices are bold; capsule filters and glass-effect cards are retained.
- Cart uses + / − quantity controls and has no side-arrow add button.
- SQL insert policy now only permits customers to create pending WhatsApp orders; payment state must be changed by a trusted admin/server process.

PUBLISHING
Extract the ZIP and upload the CONTENTS of this folder (index.html, styles.css, app.js, products.js, config.js, assets/, etc.) into the ROOT of your GitHub Pages repository. Do not upload the outer folder as a nested folder.
