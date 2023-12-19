FROM node:20.9.0-alpine
WORKDIR /app
COPY package.json ./
RUN npm install -g pnpm
RUN pnpm install
COPY . .
EXPOSE 8080
CMD [ "pnpm", "run", "dev" ]