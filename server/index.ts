import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleSendQuote } from "./routes/send-quote";
import { getProducts, createProduct, updateProduct, deleteProduct } from "./routes/products";
import { getProductsByCategory } from "./routes/products-category";
import { handleLogin } from "./routes/auth";
import { seedProducts } from "./routes/seed-products";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);
  app.post("/api/send-quote", handleSendQuote);
  app.post("/api/auth/login", handleLogin);

  // Product routes
  app.get("/api/products", getProducts);
  app.get("/api/products/category/:category", getProductsByCategory);
  app.post("/api/products", createProduct);
  app.put("/api/products/:id", updateProduct);
  app.delete("/api/products/:id", deleteProduct);
  app.post("/api/seed-products", seedProducts);

  return app;
}
