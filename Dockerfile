FROM node:22-alpine AS build
WORKDIR /app

# Build-time public identifier de GlitchTip. Se recibe desde Coolify.
ARG VITE_GLITCHTIP_DSN
ENV VITE_GLITCHTIP_DSN=$VITE_GLITCHTIP_DSN

COPY . .
RUN npm ci
RUN npm run build
WORKDIR /app/demo
RUN npm ci
RUN npm run build

FROM nginxinc/nginx-unprivileged:alpine
COPY --from=build /app/demo/dist /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
USER root
RUN chown -R 101:101 /usr/share/nginx/html /etc/nginx/conf.d/default.conf \
    && find /usr/share/nginx/html -type d -exec chmod 755 {} \; \
    && find /usr/share/nginx/html -type f -exec chmod 644 {} \; \
    && chmod 644 /etc/nginx/conf.d/default.conf
USER 101
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
