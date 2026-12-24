# FreshCart E-Commerce Platform

<div align="center">

**FreshCart** is a modern, responsive e-commerce platform built with **Angular v22**, reusable standalone components, Angular Signals, server-side rendering, and Tailwind CSS.

[Live Demo](https://freshcart-e-commerce-platform-k8zs.vercel.app) · [GitHub Repository](https://github.com/Ahmed-Elsayed-93/FreshCart-E-Commerce-Platform)

![Angular](https://img.shields.io/badge/Angular-v22-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwindcss)
![RxJS](https://img.shields.io/badge/RxJS-Reactive-B7178C)
![License](https://img.shields.io/badge/license-MIT-green)

</div>

## Demo Account (For Testing)

> Use the registration flow to create a personal test account, or use these sample credentials with the connected FreshCart API.

| Field | Value |
| --- | --- |
| Email | `hyje@mailinator.com` |
| Password | `Aa123456@` |

The credentials can be used to explore protected routes such as Cart, Wishlist, Checkout, Orders, Account, Addresses, and Change Password.

## Project Overview

FreshCart delivers a complete shopping experience from product discovery through checkout and account management. The application uses Angular standalone architecture, lazy-loaded feature routes, reactive signals, and SSR-aware route rendering to keep catalog pages fast and search-engine friendly while keeping authenticated data client-side.

Users can browse products and brands, filter categories, search the complete catalog, manage wishlist and cart state, create orders, track previous purchases, update profile and address information, and change account passwords.

## Key Features

### Authentication & Account Recovery

- User registration and login
- JWT-based authentication
- Route protection with `loggedGuard`
- Forgot-password email flow
- OTP/reset-code verification
- Set a new password
- Change password and update profile settings
- Address book with create and delete actions
- Password visibility controls across auth forms

### Product Discovery

- Featured products and category sections
- Shop catalog with category, subcategory, and brand filtering
- Global navbar search across product title, category, and brand
- Product details pages
- Product ratings, stock, pricing, and image galleries
- Responsive product cards and action controls

### Pagination & Carousels

- Server-backed pagination with `ngx-pagination`
- Independent pagination IDs for Home and Shop
- Smooth scrolling when changing pages
- Hero sliders and product/category carousels using `Swiper.js`

### Reactive Cart & Wishlist

- Angular Signals for immediate cart and wishlist updates
- Navbar cart and wishlist counters
- Add, remove, update, and clear cart items
- Wishlist product toggling and dedicated wishlist page
- Immediate counter synchronization after login and logout

### Orders & Payments

- Cash on delivery checkout
- Stripe checkout-session integration
- Shipping address form with Egyptian phone validation
- Order history and completed order details

### UI & Feedback

- Tailwind CSS responsive design
- Emerald/green FreshCart brand theme
- Flowbite dropdown and UI behavior
- Font Awesome icons
- Loading indicator through `ngx-spinner`
- Success/error notifications through `ngx-toastr`

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Angular v22 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Utilities | Flowbite |
| Icons | Font Awesome 7 |
| State | Angular Signals and `computed()` |
| Reactive Requests | RxJS |
| Pagination | `ngx-pagination` |
| Carousels | Swiper.js |
| Notifications | `ngx-toastr` |
| Loading Feedback | `ngx-spinner` |
| Rendering | Angular SSR with client hydration |
| Authentication | JWT stored in `localStorage` |

## Angular Architecture

- Standalone components and lazy-loaded feature routes
- `inject()` based dependency injection
- `@Service()` for application services
- Signal-based state for cart, wishlist, account, search, menu, and form visibility
- Reactive Forms with typed validation and custom cross-field validators
- Route guards for authenticated-only experiences
- HTTP interceptors for JWT headers, loading state, and API errors
- SSR render modes:
  - `Prerender` for static public authentication pages
  - `Server` for dynamic catalog and public detail pages
  - `Client` for protected, user-specific pages

## Main Routes

| Route | Description |
| --- | --- |
| `/` | Home page, featured products, categories, and carousels |
| `/shop` | Product catalog, search, filtering, and pagination |
| `/shop/:slug/:id` | Product details |
| `/brands` | Brands catalog |
| `/brands/:id` | Brand details |
| `/categories` | Categories catalog |
| `/categories/:slug/:id` | Category details |
| `/login` | Sign in |
| `/register` | Create account |
| `/forgetpassword` | OTP-based password recovery |
| `/cart` | Shopping cart |
| `/wishlist` | Saved products |
| `/checkout/:id` | Cash or online payment checkout |
| `/allorders` | Order history |
| `/account` | Account addresses |
| `/account?tab=settings` | Profile and password settings |
| `/change-password` | Dedicated change-password page |

## Project Folder Structure

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   └── services/
│   ├── features/
│   │   ├── account/
│   │   ├── auth/
│   │   ├── cart/
│   │   ├── categories/
│   │   ├── brands/
│   │   ├── home/
│   │   ├── payment/
│   │   ├── shop/
│   │   └── wishlist/
│   ├── layouts/
│   │   ├── navbar/
│   │   └── footer/
│   ├── shared/
│   │   └── ui/
│   ├── app.routes.ts
│   ├── app.routes.server.ts
│   └── app.config.ts
├── environments/
├── styles.css
└── index.html
public/
├── assets/
├── fonts/
└── favicon.svg
```

## Local Setup

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Angular CLI 22

### Clone and Run

```bash
git clone https://github.com/Ahmed-Elsayed-93/FreshCart-E-Commerce-Platform.git
cd FreshCart-E-Commerce-Platform
npm install
ng serve
```

Open `http://localhost:4200/`.

### Production Build

```bash
npm run build
```

The build output is generated in `dist/e-commerce`.

### SSR Server

```bash
npm run serve:ssr:e-commerce
```

## Environment Configuration

The API base URL is configured in `src/environments/environment.ts`:

```ts
export const environment = {
  baseUrl: 'https://ecommerce.routemisr.com/api/v1/',
};
```

## Author

**Ahmed Elsayed**

- GitHub: [Ahmed-Elsayed-93](https://github.com/Ahmed-Elsayed-93)
- LinkedIn: [Ahmed Elsayed](https://www.linkedin.com/in/ahmed-elsayed20)

---

<div align="center">

Built with Angular v22 and a fresh, modern e-commerce experience.

</div>
