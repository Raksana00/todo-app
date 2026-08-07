FROM node:20-slim

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npx prisma generate

EXPOSE 5000
CMD ["npm", "run", "dev"]
