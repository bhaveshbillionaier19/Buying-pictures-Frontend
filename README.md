## Picture Store – React + Vite + Tailwind

A simple single-page image marketplace where users can browse images, add them to a cart, and “purchase” them. When items are purchased, they are removed from the available product list for that session (no persistence).

---

## Tech Stack

- React (functional components with Hooks)
- Vite
- Tailwind CSS
- Lucide React (icons)

---

## Prerequisites

- Node.js 18+ (20.x recommended)
- npm (comes with Node)

---

## Getting Started

1. **Install dependencies**

  
   npm install
   2. **Run the development server**

  
   npm run dev
   3. **Open the app**

   Vite will print a URL in the terminal (usually `http://localhost:5173`).

   Open it in your browser to use the Picture Store.

---

## Usage

- **Browse images** in the main grid.
- Click **“Buy”** on an image to add it to the cart.
  - The button will change to **“In cart”** and be disabled to prevent duplicates.
- The **cart sidebar** shows:
  - Items in your cart (name + price)
  - Total item count and total price
- Click **“Pay and complete purchase”** to:
  - Remove purchased images from the main product grid
  - Clear the cart
  - Show a “Thank you for your purchase!” confirmation
- Refreshing the page resets the app to its initial state (no persistence).

---

## Project Scripts

- `npm run dev` – Start the dev server
- `npm run build` – Build for production
- `npm run preview` – Preview the production build
