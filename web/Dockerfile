FROM node:26-alpine
WORKDIR /app

RUN mkdir back
RUN mkdir frontend

WORKDIR /app/back

COPY ./back/*.json .

RUN npm ci

COPY ./back .

WORKDIR /app/frontend

COPY ./frontend/dist ./dist

EXPOSE 8080

WORKDIR /app/back

CMD ["node", "server"]