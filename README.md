# Paper & Pixel — Project 05
# Paper & Pixel

Paper & Pixel is a responsive fashion and wellness e-commerce demo inspired by modern streetwear marketplaces. It features fictional clothing, accessories, wellness essentials, and a functional shopping cart with a bold dark theme and orange accent styling.

A responsive, data-driven mini e-commerce shop built for the InternCircle Project 05 fullstack web development brief.
## Features

## Requirements covered
- 11 products rendered dynamically from a JavaScript array
- Categories for T-shirts, hoodies, sweatshirts, co-ords, accessories, bundles, and wellness
- Product filtering with category chips
- Add to cart, quantity controls, remove item, and cart count
- Indian Rupee pricing and automatic subtotal calculation
- ₹40 delivery below ₹500 and free delivery above ₹500
- Cart persistence using `localStorage`
- Responsive layout for desktop and mobile
- Demo checkout modal with no payment or card details collected

- Eight products rendered from a JavaScript array
- Add to cart, quantity controls, removal, item count, and line totals
- INR currency formatting with `toLocaleString('en-IN')`
- Delivery fee of ₹40 below ₹500; free delivery at ₹500 and above
- Cart persistence with `localStorage`
- Responsive catalogue and shopping cart drawer
- Modal checkout preview clearly labelled as a demonstration; no payment is taken
## Tech used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`

## Run locally

Open `index.html` with VS Code Live Server, or serve this folder with any static web server.
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Start the project with Live Server, or open `index.html` in a browser.

No API key or backend is required.

## Project structure

```text
index.html   Main shop layout
style.css    Dark responsive UI styles
app.js       Product data, filters, cart logic, and checkout preview
```

## Note

This is a learning/demo project. The wellness products are fictional catalogue items and the checkout does not process real orders or payments.
