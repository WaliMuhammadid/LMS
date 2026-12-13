FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY packages/shared/package.json packages/shared/
COPY apps/lms-worker/package.json apps/lms-worker/
RUN npm install --workspace=@lms/shared --workspace=@lms/worker --include-workspace-root
COPY tsconfig.base.json ./
COPY packages/shared ./packages/shared
COPY apps/lms-worker ./apps/lms-worker
RUN npm run build --workspace=@lms/shared
RUN npm run build --workspace=@lms/worker

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/shared/package.json ./packages/shared/
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/apps/lms-worker/package.json ./apps/lms-worker/
COPY --from=builder /app/apps/lms-worker/dist ./apps/lms-worker/dist
CMD ["node", "apps/lms-worker/dist/main.js"]
