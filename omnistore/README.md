# OmniStore

OmniStore is a small React storefront built with Vite and React Router. It loads product data from the public [DummyJSON Products API](https://dummyjson.com/docs/products), lets you search and browse products, and provides product details and a working cart.

## Features

- The home page fetches up to 30 products from `https://dummyjson.com/products?limit=30` when the app loads.
- Search filters the loaded products by title.
- Each product card links to `/product/:id`. The detail page fetches the selected product from `https://dummyjson.com/products/:id` and displays its images, description, price, and rating.
- Products can be added to the cart from either the grid or detail page. The cart supports quantity changes and item removal, and shows the item count and total.
- Loading and friendly error messages are shown while product requests are pending or fail. Unknown URLs display a Not Found page.

The cart is held in React state while the app is open; it is not saved across page reloads.

## Run locally

Use Node.js and npm, then run these commands from the `omnistore` project directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Vite serves the app through its SPA fallback, so product detail URLs also load when opened or refreshed directly during development.

## Other commands

```sh
npm run lint    # Check the source with Oxlint
npm run build   # Create a production build in dist/
npm run preview # Preview the production build locally
```

## Project structure

- `src/App.jsx` — shared cart state, product-list request, and route definitions.
- `src/pages/ProductDetail.jsx` — product detail request and page.
- `src/pages/NotFound.jsx` — fallback route.
- `src/components/` — header, product cards/grid, and cart UI.
- `src/App.css` and `src/index.css` — storefront styling and global styles.
