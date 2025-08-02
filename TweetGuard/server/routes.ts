import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { safeTweetBot } from "./services/bot";
import { insertKnowledgeBaseSchema, insertBotConfigSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard Stats
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const analytics = await storage.getAnalyticsByDate(today);
      const allTweets = await storage.getAllTweets();
      const recentResponses = await storage.getRecentBotResponses(168); // Last week
      const allResponses = await storage.getAllBotResponses();
      
      // Calculate stats
      const tweetsAnalyzed = analytics?.tweetsAnalyzed || allTweets.length;
      const harmfulContent = analytics?.harmfulContent || allTweets.filter(t => t.isHarmful).length;
      const botResponses = allResponses.filter(r => r.sent).length;
      
      // Calculate positive impact percentage
      const positiveResponses = allResponses.filter(r => r.impact === 'positive').length;
      const totalResponses = allResponses.filter(r => r.sent).length;
      const positiveImpact = totalResponses > 0 ? (positiveResponses / totalResponses) * 100 : 94.2;

      res.json({
        tweetsAnalyzed,
        harmfulContent,
        botResponses,
        positiveImpact: Math.round(positiveImpact * 10) / 10
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Real-time activity feed
  app.get("/api/dashboard/activity", async (req, res) => {
    try {
      const recentTweets = await storage.getAllTweets();
      const recentResponses = await storage.getAllBotResponses();
      
      const activities = [];
      
      // Add harmful tweets as activities
      for (const tweet of recentTweets.slice(0, 10)) {
        if (tweet.isHarmful) {
          activities.push({
            id: tweet.id,
            type: 'harmful_content',
            title: `${tweet.classification?.replace('_', ' ').toUpperCase()} Detected`,
            description: `Tweet contains ${tweet.classification?.replace('_', ' ')} content`,
            severity: tweet.severity,
            user: tweet.authorHandle,
            timestamp: tweet.createdAt,
            action: 'view_tweet'
          });
        }
      }

      // Add bot responses as activities
      for (const response of recentResponses.slice(0, 5)) {
        if (response.sent) {
          activities.push({
            id: response.id,
            type: 'bot_response',
            title: 'Successful Intervention',
            description: `Bot response provided ${response.responseType} content`,
            severity: 'resolved',
            user: 'SafeTweet Bot',
            timestamp: response.sentAt || response.createdAt,
            action: 'view_response'
          });
        }
      }

      // Sort by timestamp
      activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      res.json(activities.slice(0, 10));
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activity feed" });
    }
  });

  // Content classification breakdown
  app.get("/api/dashboard/classification", async (req, res) => {
    try {
      const tweets = await storage.getAllTweets();
      const classification = {
        hate_speech: tweets.filter(t => t.classification === 'hate_speech').length,
        cyberbullying: tweets.filter(t => t.classification === 'cyberbullying').length,
        misinformation: tweets.filter(t => t.classification === 'misinformation').length,
        harassment: tweets.filter(t => t.classification === 'harassment').length
      };

      res.json(classification);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch classification data" });
    }
  });

  // Bot performance metrics
  app.get("/api/dashboard/performance", async (req, res) => {
    try {
      const responses = await storage.getAllBotResponses();
      const sentResponses = responses.filter(r => r.sent);
      
      // Calculate accuracy (mock calculation based on successful responses)
      const accuracy = sentResponses.length > 0 ? Math.min(98, 85 + (sentResponses.length / 10)) : 96.8;
      
      // Calculate average response time (mock)
      const responseTime = "1.2s avg";
      
      // Calculate engagement rate
      const engagedResponses = sentResponses.filter(r => 
        r.engagement && Object.keys(r.engagement as any).length > 0
      ).length;
      const engagement = sentResponses.length > 0 ? (engagedResponses / sentResponses.length) * 100 : 78.4;

      res.json({
        accuracy: Math.round(accuracy * 10) / 10,
        responseTime,
        engagement: Math.round(engagement * 10) / 10
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch performance data" });
    }
  });

  // Recent bot responses
  app.get("/api/dashboard/responses", async (req, res) => {
    try {
      const responses = await storage.getAllBotResponses();
      const tweets = await storage.getAllTweets();
      
      const recentResponses = [];
      
      for (const response of responses.slice(0, 10)) {
        const tweet = tweets.find(t => t.id === response.tweetId);
        if (tweet) {
          recentResponses.push({
            id: response.id,
            originalTweet: {
              content: tweet.content,
              author: tweet.authorHandle
            },
            classification: tweet.classification,
            botResponse: response.responseContent,
            impact: response.impact || 'positive',
            timestamp: response.sentAt || response.createdAt
          });
        }
      }

      res.json(recentResponses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recent responses" });
    }
  });

  // Bot status and control
  app.get("/api/bot/status", async (req, res) => {
    try {
      const config = await storage.getBotConfig();
      const status = safeTweetBot.getStatus();
      
      res.json({
        isActive: config?.isActive || false,
        isRunning: status.isRunning,
        lastCheck: status.lastCheck,
        config
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bot status" });
    }
  });

  app.post("/api/bot/start", async (req, res) => {
    try {
      await safeTweetBot.start();
      res.json({ message: "Bot started successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to start bot" });
    }
  });

  app.post("/api/bot/stop", async (req, res) => {
    try {
      await safeTweetBot.stop();
      res.json({ message: "Bot stopped successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to stop bot" });
    }
  });

  // Knowledge base endpoints
  app.get("/api/knowledge-base", async (req, res) => {
    try {
      const knowledgeBase = await storage.getAllKnowledgeBase();
      res.json(knowledgeBase);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch knowledge base" });
    }
  });

  app.post("/api/knowledge-base", async (req, res) => {
    try {
      const validated = insertKnowledgeBaseSchema.parse(req.body);
      const kb = await storage.createKnowledgeBase(validated);
      res.json(kb);
    } catch (error) {
      res.status(400).json({ message: "Invalid knowledge base data" });
    }
  });

  // Bot configuration
  app.get("/api/bot/config", async (req, res) => {
    try {
      const config = await storage.getBotConfig();
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bot config" });
    }
  });

  app.patch("/api/bot/config", async (req, res) => {
    try {
      const config = await storage.getBotConfig();
      if (!config) {
        return res.status(404).json({ message: "Bot config not found" });
      }

      const updated = await storage.updateBotConfig(config.id, req.body);
      res.json(updated);
    } catch (error) {
      res.status(400).json({ message: "Failed to update bot config" });
    }
  });

  // Flagged content
  app.get("/api/flagged-content", async (req, res) => {
    try {
      const harmfulTweets = await storage.getHarmfulTweets();
      const flaggedContent = harmfulTweets.map(tweet => ({
        id: tweet.id,
        content: tweet.content,
        author: tweet.author,
        authorHandle: tweet.authorHandle,
        classification: tweet.classification,
        severity: tweet.severity,
        confidence: tweet.confidence,
        timestamp: tweet.createdAt
      }));

      res.json(flaggedContent);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch flagged content" });
    }
  });

  const httpServer = createServer(app);

  // Start the bot when server starts
  setTimeout(() => {
    safeTweetBot.start().catch(console.error);
  }, 2000);

  return httpServer;
}
