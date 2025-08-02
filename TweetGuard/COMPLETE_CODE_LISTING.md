# SafeTweet - Complete Code Listing

## Project Structure
```
safetweet/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/           # shadcn/ui components
│   │   │   ├── layout/       # Layout components
│   │   │   └── dashboard/    # Dashboard components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities and query client
│   │   ├── pages/            # Application pages
│   │   ├── App.tsx           # Main app component
│   │   ├── main.tsx          # Entry point
│   │   └── index.css         # Global styles
│   └── index.html            # HTML template
├── server/
│   ├── services/             # Business logic services
│   ├── index.ts              # Server entry point
│   ├── routes.ts             # API routes
│   ├── storage.ts            # Data persistence
│   └── vite.ts               # Vite server setup
├── shared/
│   └── schema.ts             # Shared TypeScript types
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS config
├── vite.config.ts            # Vite configuration
├── Dockerfile                # Docker deployment
├── render.yaml               # Render.com deployment
├── README.md                 # Project documentation
├── DEPLOYMENT.md             # Deployment guide
└── .env.example              # Environment variables template
```

## Key Features
- Real-time AI content moderation using Groq API
- React + TypeScript frontend with shadcn/ui
- Node.js + Express backend
- In-memory storage (easily switchable to PostgreSQL)
- Docker ready for deployment
- Multiple free deployment options

## Quick Start
1. Clone/download the code
2. Run `npm install`
3. Get Groq API key from console.groq.com
4. Set `GROQ_API_KEY` environment variable
5. Run `npm run dev`
6. Open http://localhost:5000

## Deployment
Ready for deployment on:
- Render (recommended)
- Railway
- Vercel
- Netlify
- Hugging Face Spaces

See DEPLOYMENT.md for detailed instructions.