# Use Node.js 20 LTS
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build the client
RUN npm run build

# Expose port
EXPOSE 7860

# Set environment variables for Hugging Face Spaces
ENV NODE_ENV=production
ENV PORT=7860

# Start the application
CMD ["npm", "start"]