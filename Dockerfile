# Use Node.js LTS (Long Term Support) image
FROM node:22-slim

# Set working directory
WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

# Install all dependencies (including tsx for running server.ts)
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the frontend assets for production
RUN npm run build

# Expose the port the app runs on
EXPOSE 3000

# Start the application in production mode
CMD ["npm", "start"]
