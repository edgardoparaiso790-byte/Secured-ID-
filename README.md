gh repo create secureid-landing --public --source=. --remote=origin --push
https://claude.ai/public/artifacts/0a990270-7af1-463d-a4d4-6424d21e083c
# Dockerfile
FROM node:20-alpine

WORKDIR /app
COPY server/package*.json ./
RUN npm install

COPY server/ .
COPY client/build ./public

EXPOSE 3001
CMD ["node", "server.js"]
