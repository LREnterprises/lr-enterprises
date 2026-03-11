import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  categoryId: text("category_id").notNull(),
  categoryName: text("category_name").notNull(),
  image: text("image").notNull(),
  description: text("description").notNull(),
  packagingOptions: text("packaging_options").notNull(),
  exportQuality: text("export_quality").notNull(),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true });

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type ProductResponse = Product;
