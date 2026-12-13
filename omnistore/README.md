# OmniStore

OmniStore is a small React storefront built with Vite and React Router. It loads product data from the public [DummyJSON Products API](https://dummyjson.com/docs/products), lets you search and browse products, and provides product details and a working cart.

## Features

- The home page fetches up to 30 products from `https://dummyjson.com/products?limit=30` when the app loads.
- Search filters the loaded products by title.
- Each product card links to `/product/:id`. The detail page fetches the selected product from `https://dummyjson.com/products/:id` and displays its images, description, price, and rating.
- Products can be added to the cart from either the grid or detail page. The cart supports quantity changes and item removal, and is saved in browser local storage.
- Checkout validates customer name, 10-digit phone number, address, and 6-digit pincode. A valid demo order clears the cart and displays a generated order number; no payment is processed.
- Loading and friendly error messages are shown while product requests are pending or fail. Unknown URLs display a Not Found page.

## Run locally

### Prerequisites

- Node.js `20.19+` or `22.12+`
- npm (included with Node.js)
- Internet access for product data from the DummyJSON API

Verify the required tools:

```sh
node --version
npm --version
```

### Setup and development

From the repository root:

```sh
cd omnistore
npm ci
npm run dev
```

If you already opened a terminal inside this `omnistore` directory, omit the
`cd omnistore` step.

Open the local URL printed by Vite, usually
[http://localhost:5173](http://localhost:5173). Leave the terminal running while
you develop. Press `Ctrl+C` to stop the server.

Vite serves the app through its SPA fallback, so product detail URLs also load
when opened or refreshed directly during development.

## Production and screenshots

From the `omnistore` project directory, run `npm run build` to create the production site in `dist/`. When deploying to a static host, configure unknown paths such as `/product/1` and `/checkout` to serve `index.html`; the included `public/_redirects` file provides this fallback on Netlify-compatible hosts. Other hosts may require an equivalent rewrite rule.

To capture screenshots, start the app with `npm run dev`, then use your browser's screenshot feature on the storefront, a product detail page, the checkout form, and the order confirmation screen.

## Other commands

```sh
npm run lint    # Check the source with Oxlint
npm run build   # Create a production build in dist/
npm run preview # Preview the production build locally
```

## Project structure

- `src/App.jsx` — product-list request and route definitions.
- `src/context/` — shared cart state, cart actions, and local storage persistence.
- `src/pages/Checkout.jsx` — validated checkout form, order summary, and demo confirmation.
- `src/pages/ProductDetail.jsx` — product detail request and page.
- `src/pages/NotFound.jsx` — fallback route.
- `src/components/` — header, product cards/grid, and cart UI.
- `src/App.css` and `src/index.css` — storefront styling and global styles.
