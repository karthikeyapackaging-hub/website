FROM node:22-alpine

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copy API source
COPY server.js ./

ENV NODE_ENV=production
ENV PORT=8080

USER node
EXPOSE 8080

CMD ["npm", "start"]
