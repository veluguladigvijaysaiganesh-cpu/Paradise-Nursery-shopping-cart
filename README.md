# Paradise Nursery - Shopping Cart Application

## Project Name
**Paradise Nursery** — An Online Plant Shop

## Description
Paradise Nursery is a dynamic, fully functional e-commerce web application for browsing and purchasing houseplants online. Built with **React** and **Redux Toolkit**, this project delivers a modern, user-friendly shopping experience where customers can explore a wide variety of plants, add them to a cart, and manage their selections before checkout.

## Features
- **Landing Page**: A welcoming homepage with the company name, tagline, and a "Get Started" button that navigates users to the product listing.
- **Product Listing Page**: Browse houseplants organized into categories (Air Purifying, Aromatic Fragrant, and Insect Repellent plants), each displaying a thumbnail image, name, description, and price.
- **Shopping Cart**: Add plants to the cart, adjust quantities (increase/decrease), remove items, and view dynamically calculated totals.
- **Navigation Bar**: Persistent navbar across all pages with links to Home, Plants, and Cart, including a live cart item count badge.
- **About Us Page**: Information about Paradise Nursery and its mission.
- **State Management**: Redux Toolkit is used for global cart state management via a dedicated CartSlice.
- **Responsive Design**: Clean, modern CSS styling with a nature-inspired color palette.

## Tech Stack
- React 18
- Redux Toolkit
- React Router DOM
- CSS3

## Getting Started
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the development server.
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
```
src/
├── App.jsx            # Main app with routing and landing page
├── App.css            # Global styles and background image
├── store.js           # Redux store configuration
├── CartSlice.jsx      # Redux slice for shopping cart state
├── ProductList.jsx    # Product listing page with categories
├── CartItem.jsx       # Shopping cart page with item management
└── AboutUs.jsx        # About Us company page
```

## Author
Paradise Nursery Development Team
