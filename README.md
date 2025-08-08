# Patitas: Aplicación Full-Stack para Veterinaria

## Introducción

Patitas es una aplicación web full-stack diseñada para gestionar una clínica veterinaria. Permite a los clientes ver información sobre los servicios y agendar citas, mientras que proporciona una vista de administrador para consultar las citas programadas.

Este repositorio contiene dos proyectos principales:

*patitas-webapp:* Una aplicación de página única (SPA) desarrollada con Angular 20.1.5.

*api:* Una API RESTful desarrollada con Spring Boot, Java 17 y una DB en H2.

## Para usuarios Windows
Todo el desarrollo fue realizado utilizando [Ubuntu via WSL](https://documentation.ubuntu.com/wsl/latest/tutorials/develop-with-ubuntu-wsl/) lo cual facilita la instalación de los aplicativos y disminuye tiempos de desarrollo. Realiza tu instalación para poder seguir al pie de la letra esta documentación.

## Sobre las APIs definidas
En esta misma ruta se encuentra el archivo **api.raml**, el cual puedes consultar para conocer los contratos especificados para el funcionamiento del proyecto.

## Para comprobar el funcionamiento de las API
En esta misma ruta se encuentra el archivo **patitas-collection.json** que puedes importar en postman, te creará una colección con la cual puedes comprobar el funcionamiento de la *api*.

## Para empezar
Abre tu consola con Ubuntu en caso de ser usuario Windows, para usuarios Ubuntu el proceso no cambia, solo abre tu consola.

Ejecuta:
```
git status
```
En caso de no estar instalado puedes ejecutar:
```
sudo apt update
sudo apt install git
```
Una vez instalado ejecuta:
```
git clone https://github.com/fuch-dev/repo-prueba.git
```
Y por último ejecuta:
```
cd repo-prueba
```
Para poder continuar, tanto en **api** como en **patitas-webapp** existe un HELP.md con la documentación correspondiente.

