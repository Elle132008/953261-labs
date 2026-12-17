
// 953261 Lab 4 — the Kad Café server in Express 5.

import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(
  await readFile(new URL("./data/menu.json", import.meta.url), "utf8")
);

const shop = JSON.parse(
  await readFile(new URL("./data/shop.json", import.meta.url), "utf8")
);

let orders = [];
let nextId = 1;

export const app = express();

app.use(logger);

// Example route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Sawasdee from Kad Café" });
});

// Task 1 — Serve files in the public folder
app.use(express.static("public"));

// Task 5a — Read JSON request bodies
app.use(express.json());

// Task 2 — Get shop information
app.get("/api/shop", (req, res) => {
  res.json(shop);
});

// Task 3 — Get all menu items or filter by category
app.get("/api/menu", (req, res) => {
  const category = req.query.category;

  if (category) {
    const filteredMenu = menu.filter(
      (item) => item.category === category
    );

    return res.json(filteredMenu);
  }

  res.json(menu);
});

// Task 4 — Get one menu item by ID
app.get("/api/menu/:id", (req, res) => {
  const id = req.params.id;

  const item = menu.find((item) => item.id === id);

  if (!item) {
    return res.status(404).json({
      error: `No menu item with id ${id}`
    });
  }

  res.json(item);
});

// Task 5b — Create a new order
app.post("/api/orders", (req, res) => {
  const { itemId, qty } = req.body ?? {};

  const item = menu.find((item) => item.id === itemId);

  if (!item) {
    return res.status(400).json({
      error: "Unknown menu item"
    });
  }

  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({
      error: "Quantity must be a whole number greater than 0"
    });
  }

  const order = {
    id: nextId,
    itemId: item.id,
    name: item.name,
    qty: qty,
    total: item.price * qty
  };

  orders.push(order);
  nextId++;

  res.status(201).json(order);
});

// Task 6 — Get all orders
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

// Task 8 — Delete an order by ID
app.delete("/api/orders/:id", (req, res) => {
  const id = Number(req.params.id);

  const orderIndex = orders.findIndex(
    (order) => order.id === id
  );

  if (orderIndex === -1) {
    return res.status(404).json({
      error: `No order with id ${req.params.id}`
    });
  }

  orders.splice(orderIndex, 1);

  res.sendStatus(204);
});

// Task 7 — Handle unknown API routes (MUST BE LAST)
app.use("/api", (req, res) => {
  res.status(404).json({
    error: `No route ${req.method} ${req.originalUrl}`
  });
});
