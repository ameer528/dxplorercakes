# D'Xplorer Cakes — Website

A responsive, static website built with HTML, CSS and vanilla JavaScript. It is designed to deploy directly to Vercel from GitHub.

## Run locally
Open `index.html` in a browser, or run a local static server from this folder:
```bash
python -m http.server 5173
```
Then visit `http://localhost:5173`.

## Deploy to Vercel
1. Extract this ZIP.
2. Create a new GitHub repository.
3. Upload the contents of this folder (make sure `index.html`, `styles.css`, and `app.js` are at the repository root).
4. Import the repository into Vercel.
5. Framework preset: **Other**.
6. Build command: leave blank.
7. Output directory: `.` (or leave the default if Vercel detects the static site).
8. Deploy.

No build step or package installation is required.

## Before going live
- Confirm the WhatsApp number in `app.js` (`WHATSAPP_NUMBER`).
- Replace demo photography with D'Xplorer's approved original product images.
- Confirm all branch addresses, hours, and service descriptions.
- Add final product names, descriptions, options, and prices.
- Connect a payment provider (for example Paystack or Flutterwave) and a secure backend before accepting live card payments. This first version sends the order enquiry to WhatsApp; it does not collect or process payments.
- Connect the existing domain after deployment in Vercel project settings.

## Editing products
The sample product catalogue is in the `products` array at the top of `app.js`. Each item has `id`, `name`, `category`, `tag`, `desc`, and `image`. Categories used by the filters: `celebration`, `wedding`, `pastry`, and `treats`.

## Notes
All product imagery is illustrative demo photography from Unsplash. Product names and copy are starter content, not a confirmed live inventory or price list.
