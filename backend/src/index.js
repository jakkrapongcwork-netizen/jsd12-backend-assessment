import express from "express";

import { products } from './fakeData/fakeProducts.js'

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Express + Tailwind</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="min-h-screen bg-gray-50 text-gray-800">
      <main class="max-w-2xl mx-auto p-8">
        <div class="rounded-xl bg-white shadow-sm ring-1 ring-gray-100 p-8">
          <h1 class="text-3xl font-bold tracking-tight text-blue-600">
            Hello Client, I am your Server!
          </h1>
    </body>
  </html>`);
});

app.get("/products", (req, res) => {
  res.json(products);
});

// GET /products/:id - Return a single product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});

// POST /products - Add a new product
app.post("/products", (req, res) => {
  const lastId = products.length > 0
    ? Math.max(...products.map(p => Number(p.id)))
    : 0;

  const newProduct = {
    id: String(lastId + 1),
    quantity: 1,
    ...req.body,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /products/:id - Update an existing product
app.put("/products/:id", (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }
  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});

// DELETE /products/:id - Remove a product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }
  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted[0] });
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT} 🟢`);
});