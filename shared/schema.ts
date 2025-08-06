import { sql } from "drizzle-orm";
import {
  index,
  jsonb,
  pgTable,
  text,
  varchar,
  timestamp,
  integer,
  boolean,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)]
);

// Users table (required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  city: varchar("city"),
  country: varchar("country"),
  favoriteAlbum: varchar("favorite_album"),
  bio: text("bio"),
  role: varchar("role").default("user"), // user, admin
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Master disc catalog
export const discs = pgTable("discs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  year: integer("year").notNull(),
  trackCount: integer("track_count"),
  description: text("description"),
  coverImageUrl: varchar("cover_image_url"),
  isApproved: boolean("is_approved").default(false),
  requestedBy: varchar("requested_by").references(() => users.id),
  approvedBy: varchar("approved_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User's disc collection (many-to-many)
export const userDiscs = pgTable("user_discs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  discId: varchar("disc_id").notNull().references(() => discs.id),
  owned: boolean("owned").default(false),
  wishlist: boolean("wishlist").default(false),
  addedAt: timestamp("added_at").defaultNow(),
});

// Disc requests
export const discRequests = pgTable("disc_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  year: integer("year"),
  description: text("description"),
  requestedBy: varchar("requested_by").notNull().references(() => users.id),
  status: varchar("status").default("pending"), // pending, approved, rejected
  adminNotes: text("admin_notes"),
  reviewedBy: varchar("reviewed_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Chat messages
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").notNull().references(() => users.id),
  toUserId: varchar("to_user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  userDiscs: many(userDiscs),
  discRequests: many(discRequests, { relationName: "requestedDiscs" }),
  reviewedDiscRequests: many(discRequests, { relationName: "reviewedDiscs" }),
  sentMessages: many(messages, { relationName: "sentMessages" }),
  receivedMessages: many(messages, { relationName: "receivedMessages" }),
  requestedDiscs: many(discs, { relationName: "requestedDiscs" }),
  approvedDiscs: many(discs, { relationName: "approvedDiscs" }),
}));

export const discsRelations = relations(discs, ({ many, one }) => ({
  userDiscs: many(userDiscs),
  requester: one(users, {
    fields: [discs.requestedBy],
    references: [users.id],
    relationName: "requestedDiscs",
  }),
  approver: one(users, {
    fields: [discs.approvedBy],
    references: [users.id],
    relationName: "approvedDiscs",
  }),
}));

export const userDiscsRelations = relations(userDiscs, ({ one }) => ({
  user: one(users, {
    fields: [userDiscs.userId],
    references: [users.id],
  }),
  disc: one(discs, {
    fields: [userDiscs.discId],
    references: [discs.id],
  }),
}));

export const discRequestsRelations = relations(discRequests, ({ one }) => ({
  requester: one(users, {
    fields: [discRequests.requestedBy],
    references: [users.id],
    relationName: "requestedDiscs",
  }),
  reviewer: one(users, {
    fields: [discRequests.reviewedBy],
    references: [users.id],
    relationName: "reviewedDiscs",
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  fromUser: one(users, {
    fields: [messages.fromUserId],
    references: [users.id],
    relationName: "sentMessages",
  }),
  toUser: one(users, {
    fields: [messages.toUserId],
    references: [users.id],
    relationName: "receivedMessages",
  }),
}));

// Zod schemas
export const upsertUserSchema = createInsertSchema(users).pick({
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
  city: true,
  country: true,
  favoriteAlbum: true,
  bio: true,
});

export const insertDiscSchema = createInsertSchema(discs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDiscRequestSchema = createInsertSchema(discRequests).omit({
  id: true,
  status: true,
  adminNotes: true,
  reviewedBy: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const toggleUserDiscSchema = z.object({
  discId: z.string(),
  owned: z.boolean().optional(),
  wishlist: z.boolean().optional(),
});

export const reviewDiscRequestSchema = z.object({
  status: z.enum(["approved", "rejected"]),
  adminNotes: z.string().optional(),
});

export const updateUserRoleSchema = z.object({
  role: z.enum(["user", "admin"]),
  isActive: z.boolean(),
});

// Types
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type Disc = typeof discs.$inferSelect;
export type InsertDisc = z.infer<typeof insertDiscSchema>;
export type UserDisc = typeof userDiscs.$inferSelect;
export type DiscRequest = typeof discRequests.$inferSelect;
export type InsertDiscRequest = z.infer<typeof insertDiscRequestSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type ToggleUserDisc = z.infer<typeof toggleUserDiscSchema>;
export type ReviewDiscRequest = z.infer<typeof reviewDiscRequestSchema>;
export type UpdateUserRole = z.infer<typeof updateUserRoleSchema>;
