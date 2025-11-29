import { sql } from "drizzle-orm";
import { pgTable, serial, text, varchar, timestamp, uuid, boolean } from "drizzle-orm/pg-core";

// Create the "users" table with the new schema for PostgreSQL
export const users = pgTable("users", {
  id: serial("id").primaryKey(), // Auto-increment primary key
  uuid: uuid("uuid").notNull().unique(), // UUID field, ensuring uniqueness
  created_at: timestamp("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`), // Default timestamp for created_at
  full_name: varchar("full_name", { length: 255 }).notNull(), // User's full name, not null
  avatar_url: text("avatar_url"), // URL for user's avatar (nullable)
  phone: text("phone"), // User's phone (nullable)
  address: text("address"), // User's address (nullable)
  city: text("city"), // City (nullable)
  state: text("state"), // State (nullable)
  pincode: text("pincode"), // Pincode (nullable)
  updated_at: timestamp("updated_at"), // Updated timestamp (nullable)
  email_notifications: boolean("email_notifications"), // Whether email notifications are enabled
  bio: text("bio"), // User's bio (nullable)
  user_login_info: text("user_login_info"), // Login info, stored as JSON in text format
  email: text("email").notNull(), // User's email, not null
  reviews: text("reviews"), // Store reviews as JSON string
});
