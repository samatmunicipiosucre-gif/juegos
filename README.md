# Juegos Bíblicos Interactivos

Plataforma web de juegos bíblicos interactivos con sistema de puntuaciones y premios.

## Características

- Sistema de autenticación de usuarios
- Tabla de mejores puntuaciones (Top 10)
- Sistema de premios para los mejores jugadores
- Interfaz moderna y responsive
- Actualización en tiempo real de puntuaciones

## Requisitos

- Node.js (v14 o superior)
- MySQL Server
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd juegos-biblicos
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar la base de datos:
La conexión a la base de datos ya está configurada en `database.js`. Las tablas se crearán automáticamente al iniciar el servidor.

4. Iniciar el servidor:
```bash
npm start
```

Para desarrollo, puedes usar:
```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000`

## Estructura del Proyecto

- `index.html` - Página principal
- `styles.css` - Estilos CSS
- `app.js` - JavaScript del cliente
- `server.js` - Servidor Express
- `database.js` - Configuración de la base de datos

## Uso

1. Acceder a `http://localhost:3000` en el navegador
2. Registrarse con un nombre de usuario y contraseña
3. Iniciar sesión
4. ¡Comenzar a jugar!

## Seguridad

- Las contraseñas se almacenan encriptadas
- Protección contra inyección SQL
- Validación de datos de entrada
- CORS habilitado para desarrollo local

## Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request 