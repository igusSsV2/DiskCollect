import {
  users,
  discs,
  userDiscs,
  discRequests,
  messages,
  type User,
  type UpsertUser,
  type Disc,
  type InsertDisc,
  type UserDisc,
  type DiscRequest,
  type InsertDiscRequest,
  type Message,
  type InsertMessage,
  type ToggleUserDisc,
  type ReviewDiscRequest,
  type UpdateUserRole,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, or, desc, like, count } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserProfile(id: string, data: Partial<User>): Promise<User>;
  searchUsers(query: string): Promise<User[]>;

  // Disc operations
  getApprovedDiscs(): Promise<Disc[]>;
  getDisc(id: string): Promise<Disc | undefined>;
  createDisc(disc: InsertDisc): Promise<Disc>;
  approveDisc(id: string, approverId: string): Promise<Disc>;

  // User disc collection
  getUserDiscs(userId: string): Promise<(UserDisc & { disc: Disc })[]>;
  toggleUserDisc(userId: string, data: ToggleUserDisc): Promise<void>;
  getUserCollectionStats(userId: string): Promise<{
    owned: number;
    wishlist: number;
    total: number;
  }>;

  // Disc requests
  createDiscRequest(request: InsertDiscRequest): Promise<DiscRequest>;
  getPendingDiscRequests(): Promise<(DiscRequest & { requester: User })[]>;
  reviewDiscRequest(
    id: string,
    reviewerId: string,
    status: string,
    adminNotes?: string
  ): Promise<DiscRequest>;

  // Messages
  sendMessage(message: InsertMessage): Promise<Message>;
  getConversation(userId1: string, userId2: string): Promise<Message[]>;
  getUserConversations(userId: string): Promise<
    {
      user: User;
      lastMessage: Message;
    }[]
  >;

  // Admin operations
  getAllUsers(): Promise<User[]>;
  updateUserRole(userId: string, data: UpdateUserRole): Promise<User>;
  getAllDiscRequests(): Promise<(DiscRequest & { requester: User })[]>;
  getAllDiscs(): Promise<Disc[]>;
  deleteDiscRequest(id: string): Promise<void>;
  deleteDisc(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserProfile(id: string, data: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async searchUsers(query: string): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(
        or(
          like(users.firstName, `%${query}%`),
          like(users.lastName, `%${query}%`),
          like(users.city, `%${query}%`),
          like(users.favoriteAlbum, `%${query}%`)
        )
      )
      .limit(10);
  }

  // Disc operations
  async getApprovedDiscs(): Promise<Disc[]> {
    return await db
      .select()
      .from(discs)
      .where(eq(discs.isApproved, true))
      .orderBy(discs.year);
  }

  async getDisc(id: string): Promise<Disc | undefined> {
    const [disc] = await db.select().from(discs).where(eq(discs.id, id));
    return disc;
  }

  async createDisc(discData: InsertDisc): Promise<Disc> {
    const [disc] = await db.insert(discs).values(discData).returning();
    return disc;
  }

  async approveDisc(id: string, approverId: string): Promise<Disc> {
    const [disc] = await db
      .update(discs)
      .set({
        isApproved: true,
        approvedBy: approverId,
        updatedAt: new Date(),
      })
      .where(eq(discs.id, id))
      .returning();
    return disc;
  }

  // User disc collection
  async getUserDiscs(userId: string): Promise<(UserDisc & { disc: Disc })[]> {
    return await db
      .select()
      .from(userDiscs)
      .leftJoin(discs, eq(userDiscs.discId, discs.id))
      .where(eq(userDiscs.userId, userId))
      .then((rows) =>
        rows.map((row) => ({
          ...row.user_discs,
          disc: row.discs!,
        }))
      );
  }

  async toggleUserDisc(userId: string, data: ToggleUserDisc): Promise<void> {
    const existing = await db
      .select()
      .from(userDiscs)
      .where(
        and(eq(userDiscs.userId, userId), eq(userDiscs.discId, data.discId))
      );

    if (existing.length > 0) {
      await db
        .update(userDiscs)
        .set({
          owned: data.owned ?? existing[0].owned,
          wishlist: data.wishlist ?? existing[0].wishlist,
        })
        .where(
          and(eq(userDiscs.userId, userId), eq(userDiscs.discId, data.discId))
        );
    } else {
      await db.insert(userDiscs).values({
        userId,
        discId: data.discId,
        owned: data.owned ?? false,
        wishlist: data.wishlist ?? false,
      });
    }
  }

  async getUserCollectionStats(
    userId: string
  ): Promise<{ owned: number; wishlist: number; total: number }> {
    const [stats] = await db
      .select({
        owned: count(userDiscs.owned),
        wishlist: count(userDiscs.wishlist),
      })
      .from(userDiscs)
      .where(eq(userDiscs.userId, userId));

    const [totalDiscs] = await db
      .select({ count: count() })
      .from(discs)
      .where(eq(discs.isApproved, true));

    return {
      owned: stats?.owned || 0,
      wishlist: stats?.wishlist || 0,
      total: totalDiscs?.count || 0,
    };
  }

  // Disc requests
  async createDiscRequest(requestData: InsertDiscRequest): Promise<DiscRequest> {
    const [request] = await db
      .insert(discRequests)
      .values(requestData)
      .returning();
    return request;
  }

  async getPendingDiscRequests(): Promise<
    (DiscRequest & { requester: User })[]
  > {
    return await db
      .select()
      .from(discRequests)
      .leftJoin(users, eq(discRequests.requestedBy, users.id))
      .where(eq(discRequests.status, "pending"))
      .orderBy(desc(discRequests.createdAt))
      .then((rows) =>
        rows.map((row) => ({
          ...row.disc_requests,
          requester: row.users!,
        }))
      );
  }

  async reviewDiscRequest(
    id: string,
    reviewerId: string,
    status: string,
    adminNotes?: string
  ): Promise<DiscRequest> {
    const [request] = await db
      .update(discRequests)
      .set({
        status,
        reviewedBy: reviewerId,
        adminNotes,
        updatedAt: new Date(),
      })
      .where(eq(discRequests.id, id))
      .returning();
    return request;
  }

  // Messages
  async sendMessage(messageData: InsertMessage): Promise<Message> {
    const [message] = await db
      .insert(messages)
      .values(messageData)
      .returning();
    return message;
  }

  async getConversation(userId1: string, userId2: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(
        or(
          and(
            eq(messages.fromUserId, userId1),
            eq(messages.toUserId, userId2)
          ),
          and(
            eq(messages.fromUserId, userId2),
            eq(messages.toUserId, userId1)
          )
        )
      )
      .orderBy(messages.createdAt);
  }

  async getUserConversations(
    userId: string
  ): Promise<{ user: User; lastMessage: Message }[]> {
    // This is a simplified implementation - in production you'd want a more efficient query
    const allMessages = await db
      .select()
      .from(messages)
      .leftJoin(users, eq(messages.fromUserId, users.id))
      .where(or(eq(messages.fromUserId, userId), eq(messages.toUserId, userId)))
      .orderBy(desc(messages.createdAt));

    const conversationMap = new Map<string, { user: User; lastMessage: Message }>();

    for (const row of allMessages) {
      const message = row.messages;
      const otherUserId = message.fromUserId === userId ? message.toUserId : message.fromUserId;
      
      if (!conversationMap.has(otherUserId)) {
        const otherUser = await this.getUser(otherUserId);
        if (otherUser) {
          conversationMap.set(otherUserId, {
            user: otherUser,
            lastMessage: message,
          });
        }
      }
    }

    return Array.from(conversationMap.values());
  }

  // Admin operations
  async getAllUsers(): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .orderBy(desc(users.createdAt));
  }

  async updateUserRole(userId: string, data: UpdateUserRole): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getAllDiscRequests(): Promise<(DiscRequest & { requester: User })[]> {
    return await db
      .select()
      .from(discRequests)
      .leftJoin(users, eq(discRequests.requestedBy, users.id))
      .orderBy(desc(discRequests.createdAt))
      .then((rows) =>
        rows.map((row) => ({
          ...row.disc_requests,
          requester: row.users!,
        }))
      );
  }

  async getAllDiscs(): Promise<Disc[]> {
    return await db
      .select()
      .from(discs)
      .orderBy(desc(discs.createdAt));
  }

  async deleteDiscRequest(id: string): Promise<void> {
    await db.delete(discRequests).where(eq(discRequests.id, id));
  }

  async deleteDisc(id: string): Promise<void> {
    // First delete any user associations
    await db.delete(userDiscs).where(eq(userDiscs.discId, id));
    // Then delete the disc
    await db.delete(discs).where(eq(discs.id, id));
  }
}

export const storage = new DatabaseStorage();
