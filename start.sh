#!/bin/bash

# Instalar dependencias
npm install
 
# Iniciar el servidor con PM2
pm2 start server.js --name "juegos-biblicos" 