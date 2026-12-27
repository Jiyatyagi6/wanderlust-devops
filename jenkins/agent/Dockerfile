FROM node:18-slim AS node
FROM eclipse-temurin:17-jre AS java17
FROM jenkins/ssh-agent:latest
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=java17 /opt/java/openjdk /opt/java17
RUN groupadd -g 108 hostdocker && usermod -aG hostdocker jenkins
