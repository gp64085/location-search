# -----------------------------------------------------------------------------
# STAGE 1: The Build Stage
# -----------------------------------------------------------------------------
FROM node:22-alpine AS builder

# 1. Enable pnpm (Corepack is included in Node 16+)
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# 2. Copy package files
COPY package.json pnpm-lock.yaml ./

# 3. Install dependencies
# --frozen-lockfile: ensures we use exact versions from lockfile
RUN pnpm install --frozen-lockfile

# 4. Copy source code
COPY . .

# 5. Build the app
RUN pnpm run build


# -----------------------------------------------------------------------------
# STAGE 2: The Production Stage (Same as before)
# -----------------------------------------------------------------------------
FROM nginx:alpine AS production

# Copy the build output from the builder stage
# Note: Vite usually outputs to 'dist'
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]