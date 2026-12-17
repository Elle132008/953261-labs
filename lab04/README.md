# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Naw Eh Blute Phaw Tal Nal |
| **Nickname** | Elle |
| **Student ID** | 692115510 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install
npm run warmup
npm test
npm start
```

Open http://localhost:3000 to view the website.

## My API

| Request | Answer |
|---|---|
| `GET /api/hello` | 200, welcome message |
| `GET /api/shop` | 200, shop information |
| `GET /api/menu` | 200, all 9 menu items |
| `GET /api/menu?category=drink` | 200, menu items filtered by category |
| `GET /api/menu/:id` | 200, one menu item; 404 if not found |
| `POST /api/orders` | 201, creates a new order; 400 if the order is invalid |
| `GET /api/orders` | 200, displays all saved orders |
| `DELETE /api/orders/:id` | 204, deletes an order; 404 if not found |
| Unknown `/api` route | 404, error message |

## Screenshot

![My Kad Café order page](screenshot.png)

## What I learned today

I learned how to create API routes using Express.js. A 400 error means the request contains invalid information, while a 404 error means the requested item or route cannot be found. I also learned that orders are stored in memory, so they disappear when the server restarts.

## AI-use statement

I used ChatGPT to help me understand the lab instructions, learn Express.js concepts, explain the code, and fix errors. I also ran the warm-up and test commands to check that my code worked correctly.