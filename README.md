# Finanzas API

A REST API for tracking personal expenses, built with Node.js and Express.

This is the backend of a full stack expense tracker (MERN). It is a work in progress, and this README grows with the project.

## Overview

The goal of the project is a small but realistic application where a person can:

- Record expenses with a description, an amount and a category.
- Review, edit and delete them.
- Eventually see a monthly summary and spending per category.

The project is also my learning path into professional full stack development, so every step is built in small, reviewable commits.

## Status

| Area | State |
| --- | --- |
| CRUD for expenses | Working |
| Storage | In memory (data is lost when the server restarts) |
| Database | Planned: MongoDB Atlas with Mongoose |
| Frontend | Planned: React |
| Authentication | Planned |
| Deployment | Planned |

## Tech stack

- [Node.js](https://nodejs.org/) (ES Modules)
- [Express](https://expressjs.com/) 5
- Git and GitHub for version control

Coming next: MongoDB, Mongoose, React, TypeScript.

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm (it comes with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/finanzas-api.git
cd finanzas-api
npm install
```

### Running the server

```bash
# development: restarts automatically when you save a file
npm run dev

# production-style
npm start
```

The server listens on `http://localhost:3000` by default. When the `PORT` environment variable is set, it uses that port instead.

These commands expect the following scripts in `package.json`:

```json
"scripts": {
  "dev": "node --watch index.js",
  "start": "node index.js"
}
```

The project uses ES Modules, so `package.json` also needs `"type": "module"`.

## API reference

Base URL: `http://localhost:3000`

### The expense object

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | Assigned by the server, starts at 1 |
| `description` | string | Required |
| `amount` | number | Required, must be greater than 0 |
| `category` | string | Optional, defaults to `"general"` |

### Endpoints

| Method | Path | Description | Success | Errors |
| --- | --- | --- | --- | --- |
| `GET` | `/expenses` | List all expenses | `200` | |
| `GET` | `/expenses/:id` | Get one expense | `200` | `404` |
| `POST` | `/expenses` | Create an expense | `201` | `400` |
| `PUT` | `/expenses/:id` | Update an expense | `200` | `404` |
| `DELETE` | `/expenses/:id` | Delete an expense | `204` (no body) | `404` |

### Examples

Create an expense:

```http
POST /expenses
Content-Type: application/json

{ "description": "Tacos", "amount": 85, "category": "food" }
```

```json
{ "id": 1, "description": "Tacos", "amount": 85, "category": "food" }
```

Update an expense (only the fields you send change):

```http
PUT /expenses/1
Content-Type: application/json

{ "amount": 120 }
```

```json
{ "id": 1, "description": "Tacos", "amount": 120, "category": "food" }
```

List expenses:

```http
GET /expenses
```

```json
[
  { "id": 1, "description": "Tacos", "amount": 120, "category": "food" }
]
```

### Errors

Errors always come as JSON with an `error` message.

| Status | When | Body |
| --- | --- | --- |
| `400` | `description` is missing, or `amount` is not a number greater than 0 | `{ "error": "Description and amount (bigger than 0) are required" }` |
| `404` | No expense exists with that `id` | `{ "error": "Expense not found" }` |

The `:id` in the path is a route parameter. Express reads it as text, and the server converts it to a number before looking for the expense.

## Project structure

```
finanzas-api/
├── index.js        # Express app and routes
├── package.json
└── README.md
```

The code will be split into routes, controllers and models once the database is connected.

## Roadmap

- [x] In-memory CRUD for expenses
- [ ] Whitelist the fields accepted by `PUT` and share one validation function with `POST`
- [ ] Error-handling middleware
- [ ] Connect MongoDB Atlas with Mongoose
- [ ] Category model and relations between expenses and categories
- [ ] Filtering and pagination (`?page=&limit=&category=&from=&to=`)
- [ ] Monthly summary endpoint (`GET /summary`)
- [ ] Automated tests
- [ ] Deploy the API
- [ ] React frontend (dashboard, expense list, categories)
- [ ] Authentication with JWT
- [ ] TypeScript migration

## Author

Eduardo, Systems Engineering graduate, learning full stack development and looking for a first remote role.

- LinkedIn: https://www.linkedin.com/in/eduardo-daniel-urbina-martinez-702499405/
