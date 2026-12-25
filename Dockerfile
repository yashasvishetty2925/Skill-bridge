FROM node:24-bookworm-slim

# Install Python, GCC/G++, and JDK so all Study Hub coding languages run in production
RUN apt-get update && \
    apt-get install -y --no-install-recommends python3 gcc g++ default-jdk && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

ENV NODE_ENV=production
ENV PORT=3001
EXPOSE 3001

CMD ["npm", "start"]
