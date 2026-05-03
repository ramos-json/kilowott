# CRM System Integration

A lightweight CRM system for WooCommerce users. View customers, track order status, add communication notes, and add tags for customers.

Built a mock WooCommerce service layer designed to be swapped with the real WooCommerce REST api later.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React, Vite, Tailwind CSS, React Router, React Query, Recharts |
| Backend | Node.js, Express, better-sqlite3 |
| Testing | Jest |
| Data | Mock WooCommerce data + SQLite for CRM data (notes, tags) |

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── app.js                  # Express entry point
│   │   ├── services/woocommerce.js  # Mock WooCommerce data along with api
│   │   ├── db/database.js           # SQLite setup (notes + tags tables)
│   │   └── routes/
│   │       ├── customers.js         # cutomer(s)/orders routes
│   │       ├── crm.js               # Notes and tags routes
│   │       └── dashboard.js         # dashboard endpoint
│   ├── tests/                       # Jest + Supertest unit tests
│   └── data/                        # SQLite database 
│
└── frontend/
    ├── src/
    │   ├── App.jsx                  # layout
    │   ├── pages/
    │   │   ├── Dashboard.jsx        # Landing page with charts & stats
    │   │   └── Customers.jsx        # Full customer table view
    │   ├── components/
    │   │   ├── CustomerList.jsx      # Sidebar customer search
    │   │   └── CustomerDetail.jsx    # Individual customer details, along with notes,tags
    │   └── hooks/useCRM.js          # React Query hooks for all API calls
    └── vite.config.js               
```

## Quick Start

### Prerequisites

- Node.js 18+
- npm

### 1. Backend

```bash
cd backend
npm install
#Port defaults to 4000, no need for .env if testing
npm run dev             # starts on http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev             # starts on http://localhost:5173 
```

### 3. Open your browser

Navigate to `http://localhost:5173`

## Running Tests

```bash
cd backend
npm test              # runs Jest with coverage
```

## API Reference

### WooCommerce Data (mock)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/customers` | List of all customers|
| GET | `/api/customers/:id` | Get single customer |
| GET | `/api/customers/:id/orders` | Get orders for a customer |
| GET | `/api/dashboard` | Stats for dashboard |

### CRM Data (SQLite)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/customers/:id/notes` | Get notes for a customer |
| POST | `/api/customers/:id/notes` | Add a note  |
| PATCH | `/api/notes/:id/resolve` | Mark a note as resolved |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/customers/:id/tags` | Get tags (label) for a customer |
| POST | `/api/customers/:id/tags` | Add a tag  |
| DELETE | `/api/tags/:id` | Remove a tag |

## Swapping the Mock for Real WooCommerce

Change the methods below and replace instances of `customers` variable with calls to the WooCommerce REST API

```js
getCustomers({ search })
getCustomerById(id)
getOrdersByCustomer(customerId)
```
