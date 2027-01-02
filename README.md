# AppShop

A responsive e-commerce front end for tech products, built with React.

**Live demo:** https://appshop-712dd.web.app

## Features

- Home page with a hero slider, category tabs, promo banners and top rated products
- Products page with search, category and price filters, and pagination kept in the URL
- Product details with an image gallery and customer reviews
- Search modal in the navbar
- Cart saved per user and for guests
- Login and logout
- Cash on Delivery checkout (demo, no real payment)
- Mobile bottom navigation

## Tech stack

- React (Create React App) and React Router
- Redux Toolkit
- Tailwind CSS
- Axios
- Swiper
- react-hot-toast
- DummyJSON API
- Firebase Hosting

## Getting started

```bash
git clone https://github.com/hendg3far/shop-app.git
cd shop-app
npm install
npm start
```

The app runs at http://localhost:3000.

## Demo account

| Username | Password     |
| -------- | ------------ |
| `emilys` | `emilyspass` |

This is a public DummyJSON test account.

## Project structure

```
src/
├── api/          API requests
├── components/   UI components
├── constants/    Shared values
├── hooks/        Custom hooks
├── pages/        Route pages
├── store/        Redux slices and store
└── utils/        Helper functions
```

## Build and deploy

```bash
npm run build
firebase deploy --only hosting
```

## Notes

- DummyJSON only simulates adding, updating and deleting carts, so the cart is stored in `localStorage`.
- Orders are not sent to a server.

## Author

**Hend Jafar** · [GitHub](https://github.com/hendg3far) · [LinkedIn](https://www.linkedin.com/in/hend-gafar-705531146/)
