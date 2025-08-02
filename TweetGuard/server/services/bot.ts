import { storage } from "../storage";
import { analyzeContent, generateBotResponse } from "./openai";
import { twitterService } from "./twitter";
import type { Tweet, BotResponse, InsertBotResponse } from "@shared/schema";

export class SafeTweetBot {
  private isRunning = false;
  private intervalId: NodeJS.Timeout | null = null;

  async start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    console.log("SafeTweet bot started");
    
    // Monitor tweets every 30 seconds
    this.intervalId = setInterval(() => {
      this.monitorTweets().catch(console.error);
    }, 30000);

    // Initial scan
    this.monitorTweets().catch(console.error);
  }

  async stop() {
    if (!this.isRunning) return;
    
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    console.log("SafeTweet bot stopped");
  }

  async monitorTweets() {
    try {
      const config = await storage.getBotConfig();
      if (!config?.isActive) return;

      const recentTweets = await twitterService.getRecentTweets();
      
      for (const tweetData of recentTweets) {
        // Check if we've already processed this tweet
        const existingTweet = await storage.getTweetByTwitterId(tweetData.id);
        if (existingTweet?.processed) continue;

        // Analyze the tweet content
        const analysis = await analyzeContent(tweetData.text);
        
        // Store the tweet
        const tweet = await storage.createTweet({
          tweetId: tweetData.id,
          content: tweetData.text,
          author: tweetData.author_name,
          authorHandle: tweetData.author_username,
          isHarmful: analysis.isHarmful,
          classification: analysis.classification,
          severity: analysis.severity,
          confidence: analysis.confidence,
          processed: true
        });

        // Update analytics
        await this.updateAnalytics(analysis);

        // If harmful content is detected and meets threshold, generate response
        if (analysis.isHarmful && 
            analysis.confidence >= config.confidenceThreshold &&
            analysis.classification &&
            config.enabledClassifications.includes(analysis.classification)) {
          
          await this.handleHarmfulContent(tweet, analysis);
        }
      }
    } catch (error) {
      console.error("Error monitoring tweets:", error);
    }
  }

  private async handleHarmfulContent(tweet: Tweet, analysis: any) {
    try {
      const config = await storage.getBotConfig();
      if (!config) return;

      // Check rate limiting
      const recentResponses = await storage.getRecentBotResponses(1); // Last hour
      if (recentResponses.length >= config.maxResponsesPerHour) {
        console.log("Rate limit reached, skipping response");
        return;
      }

      // Get relevant knowledge base content
      const knowledgeContent = await storage.getKnowledgeByCategory(analysis.classification);
      const knowledgeText = knowledgeContent.map(kb => kb.content);

      // Generate appropriate response
      const responseData = await generateBotResponse(
        tweet.content,
        analysis.classification,
        knowledgeText
      );

      // Create bot response record
      const botResponse: InsertBotResponse = {
        tweetId: tweet.id,
        responseContent: responseData.response,
        responseType: responseData.type,
        sent: false,
        engagement: {},
        impact: null
      };

      const response = await storage.createBotResponse(botResponse);

      // Post the response (with delay to appear more natural)
      setTimeout(async () => {
        try {
          const success = await twitterService.postReply(tweet.tweetId, responseData.response);
          if (success) {
            await storage.updateBotResponse(response.id, {
              sent: true,
              sentAt: new Date()
            });
            console.log(`Bot responded to harmful tweet: ${tweet.tweetId}`);
          }
        } catch (error) {
          console.error("Error posting bot response:", error);
        }
      }, config.responseDelay * 1000);

    } catch (error) {
      console.error("Error handling harmful content:", error);
    }
  }

  private async updateAnalytics(analysis: any) {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      let analytics = await storage.getAnalyticsByDate(today);
      
      if (!analytics) {
        analytics = await storage.createAnalytics({
          tweetsAnalyzed: 1,
          harmfulContent: analysis.isHarmful ? 1 : 0,
          botResponses: 0,
          positiveImpact: 0,
          classifications: analysis.isHarmful ? { [analysis.classification]: 1 } : {}
        });
      } else {
        const classifications = analytics.classifications as any || {};
        if (analysis.isHarmful && analysis.classification) {
          classifications[analysis.classification] = (classifications[analysis.classification] || 0) + 1;
        }

        await storage.updateAnalytics(analytics.id, {
          tweetsAnalyzed: analytics.tweetsAnalyzed + 1,
          harmfulContent: analytics.harmfulContent + (analysis.isHarmful ? 1 : 0),
          classifications
        });
      }
    } catch (error) {
      console.error("Error updating analytics:", error);
    }
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      lastCheck: new Date().toISOString()
    };
  }
}

export const safeTweetBot = new SafeTweetBot();
