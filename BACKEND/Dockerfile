# --- FASE 1: Construcción (El "Chef" que prepara) ---
# CAMBIO: Usamos una imagen con Maven y JDK 21
FROM maven:3.9-eclipse-temurin-21 AS build

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero el pom.xml para aprovechar el caché de Docker
COPY pom.xml .
RUN mvn dependency:go-offline

# Copiamos el resto del código fuente
COPY src ./src

# Compilamos la aplicación y creamos el .jar
RUN mvn package -DskipTests

# --- FASE 2: Ejecución (El "Tupper" final) ---
# CAMBIO: Usamos una imagen ligera que solo tiene JDK 21 para "ejecutar"
FROM openjdk:21-slim

# Establecemos el directorio de trabajo
WORKDIR /app

# Copiamos SOLO el .jar compilado desde la fase de "build"
COPY --from=build /app/target/*.jar app.jar

# Exponemos el puerto en el que corre Spring Boot
EXPOSE 8080

# El comando para iniciar la aplicación cuando el contenedor arranque
ENTRYPOINT ["java", "-jar", "app.jar"]