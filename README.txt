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