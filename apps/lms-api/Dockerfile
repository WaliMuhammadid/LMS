FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY packages/shared/package.json packages/shared/
COPY apps/lms-api/package.json apps/lms-api/
RUN npm install --workspace=@lms/shared --workspace=@lms/api --include-workspace-root
COPY tsconfig.base.json ./
COPY packages/shared ./packages/shared
COPY apps/lms-api ./apps/lms-api
RUN npm run build --workspace=@lms/shared
RUN npx prisma generate --schema=apps/lms-api/prisma/schema.prisma
RUN npm run build --workspace=@lms/api

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/shared/package.json ./packages/shared/
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/apps/lms-api/package.json ./apps/lms-api/
COPY --from=builder /app/apps/lms-api/dist ./apps/lms-api/dist
COPY --from=builder /app/apps/lms-api/prisma ./apps/lms-api/prisma
EXPOSE 4000
CMD ["sh", "-c", "npx prisma migrate deploy --schema=apps/lms-api/prisma/schema.prisma && node apps/lms-api/dist/main.js"]
