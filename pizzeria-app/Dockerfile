FROM node:22-alpine
WORKDIR /pizzeria-app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
CMD npm start
