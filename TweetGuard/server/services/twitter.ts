// Mock Twitter service for development
// In production, this would use the actual Twitter API v2

export interface MockTweet {
  id: string;
  text: string;
  author_id: string;
  author_username: string;
  author_name: string;
  created_at: string;
}

// Mock data for development - replace with real Twitter API integration
const mockTweets: MockTweet[] = [
  {
    id: "1234567890",
    text: "This is such a stupid idea, whoever came up with this should be fired!",
    author_id: "user123",
    author_username: "angry_user",
    author_name: "Angry User",
    created_at: new Date(Date.now() - 5 * 60 * 1000).toISOString()
  },
  {
    id: "1234567891",
    text: "Breaking: Scientists confirm the earth is flat! Don't let them fool you with their lies!",
    author_id: "user456",
    author_username: "conspiracy_news",
    author_name: "Truth Seeker",
    created_at: new Date(Date.now() - 12 * 60 * 1000).toISOString()
  },
  {
    id: "1234567892",
    text: "You're so pathetic, nobody likes you and you should just give up already",
    author_id: "user789",
    author_username: "bully_account",
    author_name: "Mean Person",
    created_at: new Date(Date.now() - 8 * 60 * 1000).toISOString()
  },
  {
    id: "1234567893",
    text: "All people from [group] are criminals and should be deported immediately!",
    author_id: "user101",
    author_username: "hate_speaker",
    author_name: "Intolerant User",
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString()
  }
];

let tweetIndex = 0;

export class TwitterService {
  private apiKey: string;
  private bearerToken: string;

  constructor() {
    this.apiKey = process.env.TWITTER_API_KEY || process.env.TWITTER_API_KEY_ENV_VAR || "default_key";
    this.bearerToken = process.env.TWITTER_BEARER_TOKEN || process.env.TWITTER_BEARER_TOKEN_ENV_VAR || "default_token";
  }

  async getRecentTweets(): Promise<MockTweet[]> {
    // In production, this would make actual API calls to Twitter
    // For development, return mock data
    
    // Simulate new tweets arriving
    const newTweets = mockTweets.slice(tweetIndex, tweetIndex + 2);
    tweetIndex = (tweetIndex + 2) % mockTweets.length;
    
    return newTweets.map(tweet => ({
      ...tweet,
      created_at: new Date(Date.now() - Math.random() * 30 * 60 * 1000).toISOString()
    }));
  }

  async postReply(tweetId: string, content: string): Promise<boolean> {
    // In production, this would post an actual reply
    console.log(`[MOCK] Posting reply to tweet ${tweetId}: ${content}`);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return true;
  }

  async reportTweet(tweetId: string, reason: string): Promise<boolean> {
    // In production, this would report the tweet to Twitter
    console.log(`[MOCK] Reporting tweet ${tweetId} for: ${reason}`);
    
    return true;
  }
}

export const twitterService = new TwitterService();
