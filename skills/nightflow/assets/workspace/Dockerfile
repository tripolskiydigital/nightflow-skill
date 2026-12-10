# Стейдж: все демо в одном образе nginx, каждое по пути /<slug>/, аудит по /<slug>/audit/.
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /repo
COPY . .
RUN sh deploy/build-all.sh /out

FROM nginx:alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out /usr/share/nginx/html
