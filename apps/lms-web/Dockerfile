FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY packages/shared/package.json packages/shared/
COPY apps/lms-web/package.json apps/lms-web/
RUN npm install --workspace=@lms/shared --workspace=@lms/web --include-workspace-root
COPY tsconfig.base.json ./
COPY packages/shared ./packages/shared
COPY apps/lms-web ./apps/lms-web
RUN npm run build --workspace=@lms/shared
RUN npm run build --workspace=@lms/web

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/apps/lms-web/.next/standalone ./
COPY --from=builder /app/apps/lms-web/.next/static ./apps/lms-web/.next/static
EXPOSE 3000
CMD ["node", "apps/lms-web/server.js"]
