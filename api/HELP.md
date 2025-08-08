# Patitas api

Este proyecto fue generado con Spring versión 3.5 version 20.1.5.

## Servidor de Desarrollo

Para iniciar un servidor de desarrollo primero instala openjdk 17.

Puedes instalarlo ejecutando:
```
sudo apt update
sudo apt install openjdk-17-jdk
```
Para descargar las dependencias con mvn ejecuta:
```
./mvnw clean install
```
Ahora ejecuta el servidor con:
```
./mvnw spring-boot:run
```

Al terminar tu servidor estará en escucha activa en http://localhost:8080/ 

## Servidor Productivo
El servidor se ejecuta tomando como base el archivo Dockerfile. Para instalar docker ejecuta:
```
sudo snap install docker
```
Para crear la imagen de la web app ejecuta:
```
sudo docker build -t patitas-api .
```
Por último para ejecutar el servidor ejecuta:
```
docker run -p 8080:8080 patitas-api
```
Igual el servidor estará en escucha activa en http://localhost:8080/ 