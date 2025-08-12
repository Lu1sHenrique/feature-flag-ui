# Build
FROM quay.apps.hub.sefa.pa.gov.br/devops/base-images/nodejs/nodejs-18:latest AS builder

# Add application dependencies and install
ADD --chown=1001:0 package*.json ./
RUN npm install

# Add application sources and build
ADD --chown=1001:0 . $HOME
ARG profile=local
RUN npm run build -- -c ${profile}

FROM quay.apps.hub.sefa.pa.gov.br/devops/base-images/nginx/nginx-124:latest

# Add application sources
COPY --from=builder $HOME/dist/* .

# Run script uses standard ways to run the application
CMD nginx -g "daemon off;"
