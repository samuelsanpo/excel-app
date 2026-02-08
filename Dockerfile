FROM node:20-alpine

WORKDIR /app

# Install dependencies first (for caching)
COPY package*.json ./
RUN npm install

# Copy the rest of the code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Expose the Next.js port
EXPOSE 3000

# Use a shell script to run migrations and start the app
CMD npx prisma db push && npm run dev