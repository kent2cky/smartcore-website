# Smartcore Infosys website: builds the static Next.js export, then serves it with nginx.
# Works with Dokploy (Build Type: Dockerfile) or any Docker host.

# ---- Build ----
FROM node:22-alpine AS builder
WORKDIR /app

# NEXT_PUBLIC_* values are baked in at build time, so pass them as build arguments.
ARG NEXT_PUBLIC_SITE_URL=https://smartcoreinfosys.com
ARG NEXT_PUBLIC_FORM_ENDPOINT=
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_FORM_ENDPOINT=$NEXT_PUBLIC_FORM_ENDPOINT \
    NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- Serve ----
FROM nginx:1.27-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
