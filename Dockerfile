FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Baked into the bundle at build time
ARG VITE_API_URL=https://tech-hub.devora.cloud/api/v1
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM nginx:1.28-alpine

# Backend origin for the share pages (/s/{slug}); read when the container starts
ENV BACKEND_URL=https://tech-hub.devora.cloud

COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
