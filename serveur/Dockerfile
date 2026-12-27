FROM node:24-bookworm-slim
WORKDIR /app
COPY *.mjs *.js *.css *.html *.sql package.json ./
RUN npm run build && npm test && mkdir /data && chown node /data
USER node
ENV DATA_DIR=/data PORT=8790
VOLUME /data
EXPOSE 8790
CMD ["node","server.mjs"]
