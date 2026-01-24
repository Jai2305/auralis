# Stage 1: Generate Prisma client for correct platform
FROM node:20-slim AS prisma
RUN apt-get update && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY prisma ./prisma/
# Copy schema from prisma folder
COPY prisma/schema.prisma ./prisma/
RUN npx prisma generate

# Stage 2: Production runtime
FROM node:20-slim AS production
RUN apt-get update && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --only=production

# Copy Prisma client and schema from builder stage
COPY --from=prisma /usr/src/app/node_modules/.prisma ./node_modules/.prisma
COPY --from=prisma /usr/src/app/prisma ./prisma

COPY . .
EXPOSE 3000
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
