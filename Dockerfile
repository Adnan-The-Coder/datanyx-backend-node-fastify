### Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app

# install build deps
COPY package.json package-lock.json* ./
RUN npm ci --production=false

# copy sources & build
COPY . .
RUN npm run build

### Stage 2: production image
FROM node:20-alpine AS runner
WORKDIR /app

# only prod dependencies
COPY package.json package-lock.json* ./
RUN npm ci --production=true

# copy built assets
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma 2>/dev/null || true
COPY .env.production .env.production 2>/dev/null || true

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Use non-root user (optional)
RUN addgroup -S app && adduser -S app -G app
USER app

# Start the app
CMD ["node", "dist/server.js"]
