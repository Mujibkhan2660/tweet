# SafeTweet Deployment Guide

## Free Deployment Options

### 1. Render (Recommended for Full-Stack)

**Why Render?** Perfect for SafeTweet since it handles both Node.js backend and React frontend seamlessly.

**Steps:**
1. Push your code to GitHub
2. Go to [render.com](https://render.com) and sign up (free)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Add `GROQ_API_KEY` in Environment Variables
6. Deploy! Your app will be live in minutes

**Free Tier**: Enough for demos and small projects

### 2. Railway

**Steps:**
1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "Deploy from GitHub"
4. Select your repository
5. Add `GROQ_API_KEY` in Variables tab
6. Deploy automatically

**Free Tier**: $5 monthly credit

### 3. Vercel (For React-Heavy Apps)

**Steps:**
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project folder
3. Follow the prompts
4. Add `GROQ_API_KEY` in dashboard

**Note**: Better for frontend-focused apps

### 4. Netlify

**Steps:**
1. Build your app: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop your `dist` folder
4. For backend, use Netlify Functions

## Required Environment Variables

You'll need to set these in your deployment platform:

- `GROQ_API_KEY`: Get from [console.groq.com](https://console.groq.com)
- `NODE_ENV`: Set to `production`
- `PORT`: Usually set automatically by platform

## Getting Your Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for free account
3. Navigate to API Keys section
4. Create new API key
5. Copy and paste into your deployment platform

## Troubleshooting

**Build Fails?**
- Make sure all dependencies are in `dependencies`, not `devDependencies`
- Check that build command is `npm run build`

**App Won't Start?**
- Verify start command is `npm start`
- Check that `GROQ_API_KEY` is set
- Look at deployment logs for errors

**API Errors?**
- Confirm Groq API key is valid
- Check if you have API credits remaining

## Domain Setup

Most platforms provide a free subdomain:
- Render: `yourapp.onrender.com`
- Railway: `yourapp.up.railway.app`
- Vercel: `yourapp.vercel.app`
- Netlify: `yourapp.netlify.app`

You can later connect a custom domain if needed.

## Monitoring

All platforms provide:
- Deployment logs
- Runtime logs
- Performance metrics
- Environment variable management

## Scaling

Start with free tiers and upgrade when needed:
- More compute resources
- Custom domains
- Advanced features
- Better performance

Happy deploying! 🚀