# SafeTweet - AI-Powered Social Media Content Moderation

SafeTweet is a comprehensive social media content moderation platform that automatically detects and responds to harmful content on Twitter/X using AI-powered analysis.

## Features

- **Real-time Content Analysis**: Automatically detects cyberbullying, hate speech, misinformation, and harassment
- **AI-Powered Classification**: Uses Groq's fast LLM models for accurate content analysis
- **Educational Responses**: Generates helpful, non-confrontational responses to harmful content
- **Analytics Dashboard**: Track content moderation effectiveness and bot performance
- **Knowledge Base Management**: Manage educational content and resources
- **Configurable Bot Settings**: Customize response thresholds, delays, and classifications

## Technology Stack

- **Frontend**: React + TypeScript, Vite, TailwindCSS, shadcn/ui
- **Backend**: Node.js, Express, TypeScript
- **AI**: Groq API (Llama 3.1 models)
- **Database**: In-memory storage (easily switchable to PostgreSQL)
- **Deployment**: Docker, Hugging Face Spaces compatible

## Quick Start

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables:
   - `GROQ_API_KEY`: Your Groq API key from https://console.groq.com
4. Start development server: `npm run dev`
5. Open http://localhost:5000

## Environment Variables

- `GROQ_API_KEY`: Required - Your Groq API key for AI content analysis
- `NODE_ENV`: Set to 'production' for production deployments
- `PORT`: Server port (defaults to 5000, use 7860 for Hugging Face Spaces)

## Deployment

### Hugging Face Spaces

This app is ready for deployment on Hugging Face Spaces using Docker:

1. Create a new Space on Hugging Face
2. Choose "Docker" as the SDK
3. Upload your code or connect via Git
4. Add your `GROQ_API_KEY` in the Space settings
5. The app will be available at your Space URL

### Other Platforms

- **Railway**: Use the provided Dockerfile
- **Render**: Use the provided Dockerfile
- **Heroku**: Use the provided Dockerfile with PORT=\$PORT
- **Vercel**: Deploy as a Node.js application

## API Endpoints

- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/activity` - Real-time activity feed
- `GET /api/flagged-content` - List of flagged content
- `GET /api/knowledge-base` - Knowledge base entries
- `GET /api/bot/config` - Bot configuration
- `POST /api/bot/start` - Start the monitoring bot
- `POST /api/bot/stop` - Stop the monitoring bot

## Content Analysis

The system analyzes content for:

- **Hate Speech**: Content targeting people based on race, religion, gender, etc.
- **Cyberbullying**: Personal attacks, threats, or intimidation
- **Misinformation**: False or misleading information presented as fact
- **Harassment**: Repeated unwanted contact or persistent negative behavior

Each classification includes:
- Severity level (low, medium, high)
- Confidence score (0-100%)
- Reasoning for the classification

## Bot Responses

The bot generates three types of responses:
- **Educational**: Provides information and resources
- **Supportive**: Offers help and encouragement
- **Fact-check**: Corrects misinformation with accurate information

## License

MIT License - see LICENSE file for details

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For issues and questions, please open an issue on GitHub or contact the maintainers.