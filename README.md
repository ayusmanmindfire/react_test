# Product Dashboard — React App

A simple React + Vite application that displays a product dashboard with filtering, search, and a shopping cart.

## Prerequisites

- **Node.js** v18 or later
- **npm** (comes with Node.js)

## Getting Started

1. **Install dependencies**

   ```bash
   cd react_test
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Features

- Product grid with mock data
- Category filter buttons
- Search bar to filter products by name
- Summary cards (total products, average price, in-stock count)
- Shopping cart — click any product card to add it and use +/− buttons to adjust quantity










React Test 1 – Sobhan Sahoo
State Management & Mutations
  Direct state mutation in cart logic (existing.quantity += 1) may prevent React from detecting updates and re-rendering.
  Array mutation using .sort() modifies state directly instead of working on a copied array.
Closures & Async Issues
  Stale closure in setTimeout causes the "Clicked X times" notification to display outdated values.
Lifecycle & Memory Management
  setInterval is used without cleanup, leading to memory leaks and duplicate timers in StrictMode.
Calculation & Data Handling
  Shows NaN when no products match the filter.
  Cart total calculation ignores item quantity (sum + item.price instead of factoring quantity).
Rendering Issues
  Missing key props on rendered star elements leads to React warnings and potential rendering inconsistencies.
  Conditional rendering using {0 && <JSX>} displays unintended 0 in the UI.
Form Handling
  Missing e.preventDefault() causes full page reload on form submission.
  handleFormChange overwrites the entire form state, removing previously entered values.