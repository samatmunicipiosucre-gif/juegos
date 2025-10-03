const express = require('express');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const { pool, initDatabase } = require('./database');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Servir archivos estáticos desde el directorio actual

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Servidor funcionando correctamente' });
});

// Inicializar la base de datos
initDatabase().catch(err => {
    console.error('Error fatal al inicializar la base de datos:', err);
    process.exit(1);
});

// Middleware para verificar conexión a la base de datos
async function checkDbConnection(req, res, next) {
    try {
        await pool.query('SELECT 1');
        next();
    } catch (error) {
        console.error('Error de conexión a la base de datos:', error);
        res.status(503).json({ 
            error: 'Error de conexión a la base de datos. Por favor, intenta más tarde.' 
        });
    }
}

// Rutas de autenticación
app.post('/api/register', checkDbConnection, async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validación de datos
        if (!username || !password) {
            return res.status(400).json({ 
                error: 'Por favor, proporciona un nombre de usuario y contraseña.' 
            });
        }

        if (username.length < 3) {
            return res.status(400).json({ 
                error: 'El nombre de usuario debe tener al menos 3 caracteres.' 
            });
        }

        if (password.length < 6) {
            return res.status(400).json({ 
                error: 'La contraseña debe tener al menos 6 caracteres.' 
            });
        }
        
        // Verificar si el usuario ya existe
        const [users] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
        if (users.length > 0) {
            return res.status(400).json({ 
                error: 'El nombre de usuario ya existe. Por favor, elige otro.' 
            });
        }

        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Insertar nuevo usuario
        const [result] = await pool.query(
            'INSERT INTO users (username, password) VALUES (?, ?)',
            [username, hashedPassword]
        );

        res.status(201).json({ 
            message: 'Usuario registrado exitosamente',
            userId: result.insertId 
        });
    } catch (error) {
        console.error('Error en registro:', error);
        res.status(500).json({ 
            error: 'Error al registrar usuario. Por favor, intenta más tarde.' 
        });
    }
});

app.post('/api/login', checkDbConnection, async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validación de datos
        if (!username || !password) {
            return res.status(400).json({ 
                error: 'Por favor, proporciona un nombre de usuario y contraseña.' 
            });
        }
        
        // Buscar usuario
        const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
        if (users.length === 0) {
            return res.status(401).json({ 
                error: 'Usuario no encontrado. Por favor, verifica tus credenciales.' 
            });
        }

        // Verificar contraseña
        const validPassword = await bcrypt.compare(password, users[0].password);
        if (!validPassword) {
            return res.status(401).json({ 
                error: 'Contraseña incorrecta. Por favor, intenta de nuevo.' 
            });
        }

        res.json({ 
            message: 'Login exitoso',
            userId: users[0].id,
            username: users[0].username
        });
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ 
            error: 'Error al iniciar sesión. Por favor, intenta más tarde.' 
        });
    }
});

// Ruta para obtener todos los puntajes
app.get('/api/leaderboard', checkDbConnection, async (req, res) => {
    try {
        const [scores] = await pool.query(`
            SELECT 
                u.username, 
                COALESCE(CAST(SUM(s.score) AS SIGNED), 0) as score
            FROM users u
            LEFT JOIN scores s ON u.id = s.user_id
            GROUP BY u.id, u.username
            ORDER BY score DESC, u.username ASC
        `);
        
        res.json(scores);
    } catch (error) {
        console.error('Error al obtener leaderboard:', error);
        res.status(500).json({ 
            error: 'Error al obtener puntuaciones. Por favor, intenta más tarde.' 
        });
    }
});

// Ruta para verificar si un usuario ya jugó
app.get('/api/user-played/:userId/:gameType', checkDbConnection, async (req, res) => {
    try {
        const userId = req.params.userId;
        const gameType = req.params.gameType;
        
        const [scores] = await pool.query(
            'SELECT COUNT(*) as count FROM scores WHERE user_id = ? AND game_type = ?',
            [userId, gameType]
        );
        
        res.json({ hasPlayed: scores[0].count > 0 });
    } catch (error) {
        console.error('Error al verificar usuario:', error);
        res.status(500).json({ 
            error: 'Error al verificar si el usuario ya jugó.' 
        });
    }
});

// Ruta para obtener la puntuación actual de un usuario
app.get('/api/user-score/:userId', checkDbConnection, async (req, res) => {
    try {
        const userId = req.params.userId;
        
        const [scores] = await pool.query(
            'SELECT SUM(score) as currentScore FROM scores WHERE user_id = ?',
            [userId]
        );
        
        res.json(scores.length > 0 ? { currentScore: scores[0].currentScore || 0 } : { currentScore: 0 });
    } catch (error) {
        console.error('Error al obtener puntuación del usuario:', error);
        res.status(500).json({ 
            error: 'Error al obtener puntuación. Por favor, intenta más tarde.' 
        });
    }
});

// Modificar la ruta para guardar puntuación
app.post('/api/score', checkDbConnection, async (req, res) => {
    try {
        const { userId, score, gameType } = req.body;

        if (!userId || typeof score !== 'number' || !gameType) {
            return res.status(400).json({ 
                error: 'Datos de puntuación inválidos.' 
            });
        }

        // Verificar si el usuario ya jugó este juego específico
        const [existingScores] = await pool.query(
            'SELECT COUNT(*) as count FROM scores WHERE user_id = ? AND game_type = ?',
            [userId, gameType]
        );

        if (existingScores[0].count > 0) {
            return res.status(400).json({
                error: 'Este usuario ya ha jugado este juego anteriormente.'
            });
        }
        
        // Guardar puntuación
        await pool.query(
            'INSERT INTO scores (user_id, score, game_type) VALUES (?, ?, ?)',
            [userId, score, gameType]
        );

        res.status(201).json({ message: 'Puntuación guardada exitosamente' });
    } catch (error) {
        console.error('Error al guardar puntuación:', error);
        res.status(500).json({ 
            error: 'Error al guardar puntuación. Por favor, intenta más tarde.' 
        });
    }
});

// Manejador de errores global
app.use((err, req, res, next) => {
    console.error('Error no manejado:', err);
    res.status(500).json({ 
        error: 'Error interno del servidor. Por favor, intenta más tarde.' 
    });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
    console.log('Presiona Ctrl+C para detener el servidor');
}); 