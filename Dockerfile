FROM node:26.14.0-alpine3.25
RUN addgroup app_group && adduser -S app_user -G app_group
USER app_user
WORKDIR /app
RUN mkdir ./sharedData
COPY --chown=app_user package*.json .
RUN npm install
COPY --chown=app_user . .
ENV PORT=3000
EXPOSE 3000
CMD ["npm", "run", "start"]
