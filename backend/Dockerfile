# 1. Base image
FROM node:22-alpine

# 2. App directory inside container
WORKDIR /app

# 3. Copy package files first (for caching)
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy rest of code
COPY . .

# 6. Expose port your app runs on
EXPOSE 5000

# 7. Start your app
CMD ["node", "server.js"]
