# ATCS Website

A responsive, single-page React and Vite product website. It explains the adaptive traffic control platform and guides visitors toward a product walkthrough. It does not include live traffic controls or a connection to the operational ATCS software.

## Run locally

1. Install Node.js.
2. Open a terminal in this folder and run `npm install`.
3. Run `npm run dev` and open the local address shown in the terminal.

## Contact form

The form opens a draft email in the visitor's email application. To set the receiving address, copy `.env.example` to `.env.local`, set `VITE_CONTACT_EMAIL` to the client's approved contact address, and restart the development server. The static website does not transmit or store enquiries.

## Before publishing

Review `src/data/siteContent.js` against the client's user guide and verified product capabilities. The dashboard preview is illustrative sample content, not live system data. Add the client's approved logo, contact details, privacy information, and project results before launch.
