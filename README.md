# SOLEVA

SOLEVA is a fictional Lagos footwear brand and a frontend e-commerce portfolio concept. Its catalogue, editorial campaigns, prices, and contact details are fictional. Checkout creates an on-screen demonstration order summary, and the newsletter form demonstrates the signup interaction locally.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` to create a production build and `npm start` to serve it. Set `SOLEVA_SITE_URL` to the public origin when deploying so social preview URLs resolve correctly.

## Storefront

- The homepage includes a pointer-responsive campaign, scroll-driven collection showcase, category discovery, a filterable 12-style catalogue, Find Your Sole recommendations, and a shoppable lookbook.
- Product routes include two viewing angles per colour, gallery swipe and zoom, EU sizing, materials and care, and related styles. The catalogue uses Nigerian Naira.
- The shopping bag and wishlist persist in browser local storage. Demo checkout and newsletter signup do not send information to a server.
- Original generated campaign and studio images live in `public/soleva/`. The app uses Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger, and Lucide icons.
