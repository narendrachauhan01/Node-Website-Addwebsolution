FROM node:22-alpine
LABEL maintainer="Addwebsolution.pvt.ltd"
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
