### BUILD NOTIFY-SYSTEM ###
FROM quay.io/quarkus/ubi-quarkus-mandrel-builder-image:jdk-21 as build

# App directory
WORKDIR /work

# Copy the notify system
COPY . .

# Use root user
USER root

# Compile the app
RUN ./mvnw install -Dnative


### NOTIFY-SYSTEM DEPLOYMENT ###
FROM quay.io/quarkus/quarkus-micro-image:2.0

# App directory
WORKDIR /work/

# Copy compiled application in app directory
COPY --from=build /work/target/*-runner /work/application

# Change privileges to drwxrwxr-x
RUN chmod 775 /work

# Run the app
CMD ["./application"]
