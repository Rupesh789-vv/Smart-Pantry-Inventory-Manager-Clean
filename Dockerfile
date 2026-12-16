FROM maven:3-eclipse-temurin-25 AS build

WORKDIR /app

COPY backend/ ./backend/
COPY frontend/ ./backend/src/main/resources/static/

WORKDIR /app/backend

RUN mvn clean package -DskipTests

FROM eclipse-temurin:25-jre

WORKDIR /app

COPY --from=build /app/backend/target/*.jar app.jar

EXPOSE 10000

CMD ["java", "-jar", "app.jar"]