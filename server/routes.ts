import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    const seedProducts = [
      {
        name: "Premium Jaggery",
        categoryId: "jaggery",
        categoryName: "Jaggery",
        image: "https://images.unsplash.com/photo-1621245037142-6e27301d0144?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        description: "Natural traditional sweetener widely used in global markets available in powder and cube forms with export-grade packaging.",
        packagingOptions: "1kg, 5kg, 10kg, Custom export packaging",
        exportQuality: "100% Natural, FSSAI Certified, Export Grade"
      },
      {
        name: "Premium Basmati Rice",
        categoryId: "rice",
        categoryName: "Rice",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        description: "Premium Indian rice varieties including basmati and non-basmati suitable for international trade.",
        packagingOptions: "5kg, 10kg, 25kg, 50kg Bags",
        exportQuality: "High aroma, long grain, ISO Certified"
      },
      {
        name: "Fresh Coconut",
        categoryId: "coconut",
        categoryName: "Coconut Products",
        image: "https://images.unsplash.com/photo-1526362879573-0fb660c6607e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        description: "Fresh and tender coconuts, including shell products and fiber/coir products.",
        packagingOptions: "Carton boxes, Gunny bags",
        exportQuality: "Export Grade, Freshly sourced"
      },
      {
        name: "Raw & Fresh Bananas",
        categoryId: "banana",
        categoryName: "Banana Products",
        image: "https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        description: "Fresh bananas, raw bananas, banana powder, and banana leaves for culinary purposes.",
        packagingOptions: "Corrugated Export Boxes",
        exportQuality: "A-Grade, Handpicked, Ripening controlled"
      },
      {
        name: "Whole Grains & Splits",
        categoryId: "grains",
        categoryName: "Full Grains and Grain Splits",
        image: "https://images.unsplash.com/photo-1536924430914-91f9e2041b83?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        description: "Whole grains and unsplit grains processed specifically for export markets.",
        packagingOptions: "25kg, 50kg PP Bags",
        exportQuality: "Cleaned, Sorted, Moisture controlled"
      },
      {
        name: "Assorted Indian Spices",
        categoryId: "spices",
        categoryName: "Indian Spices",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        description: "High-quality spices including Ginger, Turmeric, Pepper, Cardamom, Cumin, and more.",
        packagingOptions: "Packs of 100g to 5kg, Bulk Sacks",
        exportQuality: "Premium Grade, High Essential Oil content"
      }
    ];

    for (const product of seedProducts) {
      await storage.createProduct(product);
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the database
  seedDatabase().catch(console.error);

  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  return httpServer;
}
