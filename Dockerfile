FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .

# Next.js dev server (with live reload)
EXPOSE 3000
CMD ["npm", "run", "dev"]
