FROM node:18
WORKDIR /app
RUN apt-get update && apt-get install -y fonts-liberation
COPY . .
RUN npm install
CMD ["node", "index.js"]

