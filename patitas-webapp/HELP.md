# Patitas web app

Este proyecto fue generado con  [Angular CLI](https://github.com/angular/angular-cli) version 20.1.5.

## Servidor de Desarrollo

Para iniciar un servidor de desarrollo primero instala nvm para poder instalar la versión de node.js correspondiente.

Puedes instalarlo ejecutando:
```
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```
Actualiza tu terminal con:
```
source ~/.bashrc
```
Ahora instala node.js con:
```
nvm install 22
```
Indicale a nvm que usará dicha versión:
```
nvm use 22
```
Ahora para cargar las dependencias necesarias para el proyecto ejecuta:
```
npm install
```
Para poder ejecutar el servidor de desarrollo ejecuta:
```
npx ng serve -o
```
Al terminar abrirá tu navegador en http://localhost:4200/ 

## Servidor Productivo
El servidor se ejecuta tomando como base el archivo Dockerfile. Para instalar docker ejecuta:
```
sudo snap install docker
```
Para crear la imagen de la web app ejecuta:
```
sudo docker build -t patitas-webapp .
```
Por último para ejecutar el servidor ejecuta:
```
docker run -p 8081:80 patitas-webapp
```
Abre tu navegador en http://localhost:8081/ 