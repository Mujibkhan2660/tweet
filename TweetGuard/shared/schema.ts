import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
});

export const tweets = pgTable("tweets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tweetId: text("tweet_id").notNull().unique(),
  content: text("content").notNull(),
  author: text("author").notNull(),
  authorHandle: text("author_handle").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  isHarmful: boolean("is_harmful").notNull().default(false),
  classification: text("classification"), // hate_speech, cyberbullying, misinformation, harassment
  severity: text("severity"), // low, medium, high
  confidence: integer("confidence").notNull().default(0), // 0-100
  processed: boolean("processed").notNull().default(false),
});

export const botResponses = pgTable("bot_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tweetId: varchar("tweet_id").references(() => tweets.id).notNull(),
  responseContent: text("response_content").notNull(),
  responseType: text("response_type").notNull(), // educational, supportive, fact_check
  sent: boolean("sent").notNull().default(false),
  sentAt: timestamp("sent_at"),
  engagement: jsonb("engagement"), // likes, replies, retweets
  impact: text("impact"), // positive, neutral, negative
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const knowledgeBase = pgTable("knowledge_base", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(), // cyberbullying, hate_speech, misinformation, etc.
  title: text("title").notNull(),
  content: text("content").notNull(),
  resources: jsonb("resources"), // links, phone numbers, etc.
  tags: text("tags").array(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const botConfig = pgTable("bot_config", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  isActive: boolean("is_active").notNull().default(true),
  responseDelay: integer("response_delay").notNull().default(300), // seconds
  confidenceThreshold: integer("confidence_threshold").notNull().default(75),
  maxResponsesPerHour: integer("max_responses_per_hour").notNull().default(50),
  enabledClassifications: text("enabled_classifications").array().notNull().default(['hate_speech', 'cyberbullying', 'misinformation', 'harassment']),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: timestamp("date").notNull().defaultNow(),
  tweetsAnalyzed: integer("tweets_analyzed").notNull().default(0),
  harmfulContent: integer("harmful_content").notNull().default(0),
  botResponses: integer("bot_responses").notNull().default(0),
  positiveImpact: integer("positive_impact").notNull().default(0),
  classifications: jsonb("classifications"), // breakdown by type
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
});

export const insertTweetSchema = createInsertSchema(tweets).omit({
  id: true,
  createdAt: true,
});

export const insertBotResponseSchema = createInsertSchema(botResponses).omit({
  id: true,
  createdAt: true,
  sentAt: true,
});

export const insertKnowledgeBaseSchema = createInsertSchema(knowledgeBase).omit({
  id: true,
  createdAt: true,
});

export const insertBotConfigSchema = createInsertSchema(botConfig).omit({
  id: true,
  lastUpdated: true,
});

export const insertAnalyticsSchema = createInsertSchema(analytics).omit({
  id: true,
  date: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Tweet = typeof tweets.$inferSelect;
export type InsertTweet = z.infer<typeof insertTweetSchema>;

export type BotResponse = typeof botResponses.$inferSelect;
export type InsertBotResponse = z.infer<typeof insertBotResponseSchema>;

export type KnowledgeBase = typeof knowledgeBase.$inferSelect;
export type InsertKnowledgeBase = z.infer<typeof insertKnowledgeBaseSchema>;

export type BotConfig = typeof botConfig.$inferSelect;
export type InsertBotConfig = z.infer<typeof insertBotConfigSchema>;

export type Analytics = typeof analytics.$inferSelect;
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
