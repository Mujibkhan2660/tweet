import { 
  type User, 
  type InsertUser, 
  type Tweet, 
  type InsertTweet,
  type BotResponse,
  type InsertBotResponse,
  type KnowledgeBase,
  type InsertKnowledgeBase,
  type BotConfig,
  type InsertBotConfig,
  type Analytics,
  type InsertAnalytics
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Tweets
  getTweet(id: string): Promise<Tweet | undefined>;
  getTweetByTwitterId(twitterId: string): Promise<Tweet | undefined>;
  createTweet(tweet: InsertTweet): Promise<Tweet>;
  getAllTweets(): Promise<Tweet[]>;
  getHarmfulTweets(): Promise<Tweet[]>;
  getTweetsByClassification(classification: string): Promise<Tweet[]>;

  // Bot Responses
  getBotResponse(id: string): Promise<BotResponse | undefined>;
  createBotResponse(response: InsertBotResponse): Promise<BotResponse>;
  updateBotResponse(id: string, updates: Partial<BotResponse>): Promise<BotResponse | undefined>;
  getResponsesByTweetId(tweetId: string): Promise<BotResponse[]>;
  getRecentBotResponses(hours: number): Promise<BotResponse[]>;
  getAllBotResponses(): Promise<BotResponse[]>;

  // Knowledge Base
  getKnowledgeBase(id: string): Promise<KnowledgeBase | undefined>;
  createKnowledgeBase(kb: InsertKnowledgeBase): Promise<KnowledgeBase>;
  updateKnowledgeBase(id: string, updates: Partial<KnowledgeBase>): Promise<KnowledgeBase | undefined>;
  getAllKnowledgeBase(): Promise<KnowledgeBase[]>;
  getKnowledgeByCategory(category: string): Promise<KnowledgeBase[]>;

  // Bot Config
  getBotConfig(): Promise<BotConfig | undefined>;
  createBotConfig(config: InsertBotConfig): Promise<BotConfig>;
  updateBotConfig(id: string, updates: Partial<BotConfig>): Promise<BotConfig | undefined>;

  // Analytics
  getAnalytics(id: string): Promise<Analytics | undefined>;
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;
  updateAnalytics(id: string, updates: Partial<Analytics>): Promise<Analytics | undefined>;
  getAnalyticsByDate(date: Date): Promise<Analytics | undefined>;
  getAllAnalytics(): Promise<Analytics[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private tweets: Map<string, Tweet> = new Map();
  private botResponses: Map<string, BotResponse> = new Map();
  private knowledgeBase: Map<string, KnowledgeBase> = new Map();
  private botConfigs: Map<string, BotConfig> = new Map();
  private analytics: Map<string, Analytics> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default bot config
    const defaultConfig: BotConfig = {
      id: randomUUID(),
      isActive: true,
      responseDelay: 300,
      confidenceThreshold: 75,
      maxResponsesPerHour: 50,
      enabledClassifications: ['hate_speech', 'cyberbullying', 'misinformation', 'harassment'],
      lastUpdated: new Date()
    };
    this.botConfigs.set(defaultConfig.id, defaultConfig);

    // Add sample knowledge base entries
    const kbEntries = [
      {
        id: randomUUID(),
        category: 'cyberbullying',
        title: 'Understanding Cyberbullying',
        content: 'Cyberbullying can have serious emotional and psychological effects. If you\'re experiencing online harassment, remember that it\'s not your fault and help is available.',
        resources: {
          links: ['https://www.stopbullying.gov/cyberbullying'],
          helplines: ['1-800-273-8255 (National Suicide Prevention Lifeline)']
        },
        tags: ['bullying', 'harassment', 'support'],
        active: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        category: 'hate_speech',
        title: 'Promoting Respectful Dialogue',
        content: 'Everyone deserves to be treated with dignity and respect regardless of their background. Let\'s work together to create a more inclusive online community.',
        resources: {
          links: ['https://www.adl.org/education/resources/tools-and-strategies/respond-to-hate-speech'],
          organizations: ['Anti-Defamation League', 'Southern Poverty Law Center']
        },
        tags: ['respect', 'inclusion', 'diversity'],
        active: true,
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        category: 'misinformation',
        title: 'Fact-Checking Resources',
        content: 'It\'s important to verify information before sharing. Here are reliable fact-checking resources to help you identify accurate information.',
        resources: {
          links: ['https://www.factcheck.org/', 'https://www.snopes.com/', 'https://www.politifact.com/'],
          tips: ['Check multiple sources', 'Look for primary sources', 'Verify with official organizations']
        },
        tags: ['facts', 'verification', 'truth'],
        active: true,
        createdAt: new Date()
      }
    ];

    kbEntries.forEach(entry => {
      this.knowledgeBase.set(entry.id, entry as KnowledgeBase);
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Tweets
  async getTweet(id: string): Promise<Tweet | undefined> {
    return this.tweets.get(id);
  }

  async getTweetByTwitterId(twitterId: string): Promise<Tweet | undefined> {
    return Array.from(this.tweets.values()).find(tweet => tweet.tweetId === twitterId);
  }

  async createTweet(insertTweet: InsertTweet): Promise<Tweet> {
    const id = randomUUID();
    const tweet: Tweet = { 
      ...insertTweet, 
      id, 
      createdAt: new Date() 
    };
    this.tweets.set(id, tweet);
    return tweet;
  }

  async getAllTweets(): Promise<Tweet[]> {
    return Array.from(this.tweets.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getHarmfulTweets(): Promise<Tweet[]> {
    return Array.from(this.tweets.values())
      .filter(tweet => tweet.isHarmful)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getTweetsByClassification(classification: string): Promise<Tweet[]> {
    return Array.from(this.tweets.values())
      .filter(tweet => tweet.classification === classification)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  // Bot Responses
  async getBotResponse(id: string): Promise<BotResponse | undefined> {
    return this.botResponses.get(id);
  }

  async createBotResponse(insertResponse: InsertBotResponse): Promise<BotResponse> {
    const id = randomUUID();
    const response: BotResponse = { 
      ...insertResponse, 
      id, 
      createdAt: new Date(),
      sentAt: null
    };
    this.botResponses.set(id, response);
    return response;
  }

  async updateBotResponse(id: string, updates: Partial<BotResponse>): Promise<BotResponse | undefined> {
    const response = this.botResponses.get(id);
    if (!response) return undefined;
    
    const updated = { ...response, ...updates };
    this.botResponses.set(id, updated);
    return updated;
  }

  async getResponsesByTweetId(tweetId: string): Promise<BotResponse[]> {
    return Array.from(this.botResponses.values())
      .filter(response => response.tweetId === tweetId);
  }

  async getRecentBotResponses(hours: number): Promise<BotResponse[]> {
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);
    return Array.from(this.botResponses.values())
      .filter(response => new Date(response.createdAt) >= cutoff);
  }

  async getAllBotResponses(): Promise<BotResponse[]> {
    return Array.from(this.botResponses.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  // Knowledge Base
  async getKnowledgeBase(id: string): Promise<KnowledgeBase | undefined> {
    return this.knowledgeBase.get(id);
  }

  async createKnowledgeBase(insertKb: InsertKnowledgeBase): Promise<KnowledgeBase> {
    const id = randomUUID();
    const kb: KnowledgeBase = { 
      ...insertKb, 
      id, 
      createdAt: new Date() 
    };
    this.knowledgeBase.set(id, kb);
    return kb;
  }

  async updateKnowledgeBase(id: string, updates: Partial<KnowledgeBase>): Promise<KnowledgeBase | undefined> {
    const kb = this.knowledgeBase.get(id);
    if (!kb) return undefined;
    
    const updated = { ...kb, ...updates };
    this.knowledgeBase.set(id, updated);
    return updated;
  }

  async getAllKnowledgeBase(): Promise<KnowledgeBase[]> {
    return Array.from(this.knowledgeBase.values())
      .filter(kb => kb.active)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getKnowledgeByCategory(category: string): Promise<KnowledgeBase[]> {
    return Array.from(this.knowledgeBase.values())
      .filter(kb => kb.category === category && kb.active);
  }

  // Bot Config
  async getBotConfig(): Promise<BotConfig | undefined> {
    const configs = Array.from(this.botConfigs.values());
    return configs[0]; // Return the first (and only) config
  }

  async createBotConfig(insertConfig: InsertBotConfig): Promise<BotConfig> {
    const id = randomUUID();
    const config: BotConfig = { 
      ...insertConfig, 
      id, 
      lastUpdated: new Date() 
    };
    this.botConfigs.set(id, config);
    return config;
  }

  async updateBotConfig(id: string, updates: Partial<BotConfig>): Promise<BotConfig | undefined> {
    const config = this.botConfigs.get(id);
    if (!config) return undefined;
    
    const updated = { ...config, ...updates, lastUpdated: new Date() };
    this.botConfigs.set(id, updated);
    return updated;
  }

  // Analytics
  async getAnalytics(id: string): Promise<Analytics | undefined> {
    return this.analytics.get(id);
  }

  async createAnalytics(insertAnalytics: InsertAnalytics): Promise<Analytics> {
    const id = randomUUID();
    const analytics: Analytics = { 
      ...insertAnalytics, 
      id, 
      date: new Date() 
    };
    this.analytics.set(id, analytics);
    return analytics;
  }

  async updateAnalytics(id: string, updates: Partial<Analytics>): Promise<Analytics | undefined> {
    const analytics = this.analytics.get(id);
    if (!analytics) return undefined;
    
    const updated = { ...analytics, ...updates };
    this.analytics.set(id, updated);
    return updated;
  }

  async getAnalyticsByDate(date: Date): Promise<Analytics | undefined> {
    const dateStr = date.toDateString();
    return Array.from(this.analytics.values())
      .find(analytics => new Date(analytics.date).toDateString() === dateStr);
  }

  async getAllAnalytics(): Promise<Analytics[]> {
    return Array.from(this.analytics.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }
}

export const storage = new MemStorage();
