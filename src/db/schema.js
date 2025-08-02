import {pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const favoritesTable = pgTable("favorites",{
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  historyId:integer("history_id").notNull(),
  title: text("title").notNull(),
  image: text("image"),
  history_Date: text("history_Date"),
  createdAt: timestamp("created_at").defaultNow(),
})