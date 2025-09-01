### BUILD FRONT-END ###
FROM node:latest as build-stage

# App directory
WORKDIR /app

# Copy package*.json for npm ci work properly
COPY package*.json ./

# Install app dependencies
RUN npm ci

# Copy the front-end
COPY ./ .

# Compile the front-end
RUN npm run build 


###F RONT-END DEPLOYEMENT ###
FROM nginx:latest
RUN mkdir /app
# Copy the build front-end to app directory
COPY --from=build-stage /app/dist/fr-administration-front/ /app

# Copy NginX conf
COPY nginx.conf /etc/nginx/nginx.conf

# use the user nginx
USER nginx

EXPOSE 80
