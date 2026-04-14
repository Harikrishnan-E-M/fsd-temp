# Inventory Management REST API (Express + React)

This project now contains:
- A React frontend for inventory CRUD operations
- An Express.js backend REST API with routing and middleware

## Project Structure

- `src/` -> React application
- `backend/` -> Express API server

## API Features

The backend exposes these endpoints:

- `GET /api/health` -> Health check
- `GET /api/inventory` -> List all inventory items
- `GET /api/inventory/:id` -> Get a single item by id
- `POST /api/inventory` -> Create a new item
- `PUT /api/inventory/:id` -> Update an existing item
- `DELETE /api/inventory/:id` -> Delete an item

## Middleware Included

- JSON parsing (`express.json()`)
- CORS (`cors()`)
- Request logging middleware
- Request validation middleware for create/update operations
- Not found middleware
- Centralized error handling middleware

## Inventory Item Schema

Each inventory item contains:

- `id` (UUID)
- `sku` (string, unique)
- `name` (string)
- `quantity` (integer >= 0)
- `price` (number >= 0)
- `category` (string)
- `createdAt` (ISO timestamp)
- `updatedAt` (ISO timestamp)

## Setup

1. Install frontend dependencies from project root:

```bash
npm install
```

2. Install backend dependencies:

```bash
npm --prefix backend install
```

## Run in Development

Run frontend and backend together:

```bash
npm run dev
```

Frontend: http://localhost:3000  
Backend: http://localhost:5000

Run backend only:

```bash
npm --prefix backend run dev
```

Run frontend only:

```bash
npm start
```

## Sample Create Payload

```json
{
  "sku": "SKU-1001",
  "name": "Wireless Mouse",
  "quantity": 50,
  "price": 19.99,
  "category": "Accessories"
}
```

## Notes

- Data is stored in-memory for this basic version, so it resets when backend restarts.
- For production, replace the in-memory store with a database.
