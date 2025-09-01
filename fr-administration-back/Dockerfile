FROM node:latest

# App directory
WORKDIR /usr/src/app

# Copy package*.json for npm install work properly
COPY package*.json ./

# Install app dependencies
RUN npm install

# Copy the back-end
COPY . .

# Compile the back-end
RUN npm run build

# Start the server using the production build
CMD [ "node", "dist/main.js" ]

EXPOSE 3000
