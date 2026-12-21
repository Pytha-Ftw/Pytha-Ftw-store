PYTHA FTW WEBSITE — START HERE

WHAT IS INCLUDED
- index.html: storefront homepage
- styles.css: responsive styling
- app.js: search, category filters, cart and checkout logic
- config.js: your WhatsApp and UPI settings
- products.js: editable product catalogue
- policies.html: starter policy page

IMPORTANT: THIS IS A FRONT-END STORE TEMPLATE
It does not include a secure admin dashboard, database, inventory sync, payment gateway, automatic payment verification, or automatic code delivery. Orders are requests until you manually confirm stock, price and payment.

BEFORE PUBLISHING
1. Open config.js.
2. Replace 91XXXXXXXXXX with your WhatsApp number in international format, digits only. Example: 919876543210.
3. Add your UPI ID only if you want to offer UPI app handoff. Do not publish someone else's UPI ID.
4. Open products.js.
5. Replace the sample products with real products you are authorised to resell.
6. Set active:true only for products you can actually supply.
7. Enter the correct customer selling price in INR. Set price:null for quote/enquiry-only services.
8. Update policies.html with your actual refund, cancellation, delivery and contact policies.
9. Test the website on a phone and desktop before sharing it.

HOW TO EDIT PRODUCTS
Each item in products.js has:
- id: unique short identifier
- name: displayed product name
- category: Gift Cards, Gaming, Digital Deals, or Creator Services
- description: short description
- icon: emoji shown on the product card
- price: selling price in INR, or null for ask-for-price
- active: true to display, false to hide

FREE HOSTING OPTION: GITHUB PAGES
1. Create/sign in to a GitHub account.
2. Create a new public repository named pytha-ftw-store.
3. Upload all files from this folder to the repository root (not the ZIP itself).
4. Open repository Settings > Pages.
5. Under Build and deployment, choose Deploy from a branch.
6. Select branch main and folder /(root), then Save.
7. Wait for GitHub Pages to publish. Your site URL will look like:
   https://YOUR-GITHUB-USERNAME.github.io/pytha-ftw-store/

You can also use Netlify Drop by uploading the unzipped folder at https://app.netlify.com/drop. Free plan terms and availability may change.

PAYMENT LIMITATIONS
The UPI button opens a UPI app using your configured UPI ID and the cart amount. It does not confirm payment, create a payment order, or notify the website that payment succeeded. Verify every payment in your own UPI/bank app before fulfilment. For a proper online checkout with automatic payment status, integrate a payment provider such as Razorpay using its official hosted checkout and a secure server/backend. Never put secret API keys in these static website files.

BUSINESS / COMPLIANCE
Only list gift cards, vouchers, gaming top-ups or software products when the issuer/supplier terms permit your resale and you can provide valid proof of sourcing. Follow applicable tax, consumer-protection and data-privacy requirements. Do not collect sensitive payment credentials or OTPs on this website.
