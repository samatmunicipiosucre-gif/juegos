// Variables globales
let currentUser = null;

// Configuración de fechas para los juegos
const gameSchedule = {
    'pregunta-explosiva': {
        startDate: new Date('2025-07-17T08:00:00'),
        endDate: new Date('2025-07-18T08:00:00')
    },
    'versiculo-secreto': {
        startDate: new Date('2025-07-18T08:00:00'),
        endDate: new Date('2025-07-19T08:00:00')
    },
    'quien-soy': {
        startDate: new Date('2025-07-15T08:00:00'),
        endDate: new Date('2025-07-16T15:00:00')
    }
};

// Función para verificar si un juego está disponible
function isGameAvailable(gameType) {
    const now = new Date();
    const schedule = gameSchedule[gameType];
    
    if (!schedule) return false;
    
    return now >= schedule.startDate && now < schedule.endDate;
}

// Función para obtener el mensaje de disponibilidad del juego
function getGameAvailabilityMessage(gameType) {
    const schedule = gameSchedule[gameType];
    const now = new Date();
    
    if (now < schedule.startDate) {
        return `Este juego estará disponible a partir del ${formatDateForDisplay(schedule.startDate)}`;
    } else if (now >= schedule.endDate) {
        return 'Este juego ya no está disponible';
    }
    
    return `¡Juego disponible hasta el ${formatDateForDisplay(schedule.endDate)}!`;
}

// Función para formatear fechas para mostrar
function formatDateForDisplay(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('es-ES', options);
}

// Función para guardar el usuario en localStorage
function saveUserToLocalStorage(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Función para cargar el usuario desde localStorage
function loadUserFromLocalStorage() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
}

// Función para actualizar la UI cuando el usuario está logueado
function updateUIForLoggedInUser() {
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.innerHTML = `
            <i class="fas fa-user me-2"></i>${currentUser.username}
            <button class="btn btn-link text-light p-0 ms-2" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i>
            </button>
        `;
    }
}

// Función para cerrar sesión
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    location.reload();
}

// Event Listeners para los formularios
document.addEventListener('DOMContentLoaded', () => {
    loadUserFromLocalStorage();
    setupAuthForms();
    loadLeaderboard();
    
    // Actualizar estado inicial
    updateGameAvailability();
    
    // Actualizar cada minuto
    setInterval(updateGameAvailability, 60000);
});

function setupAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleAuthMode = document.getElementById('toggleAuthMode');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    if (toggleAuthMode) {
        toggleAuthMode.addEventListener('click', toggleAuthForms);
    }
}

// Función para alternar entre formularios
function toggleAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleBtn = document.getElementById('toggleAuthMode');

    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        toggleBtn.textContent = '¿No tienes cuenta? Regístrate aquí';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        toggleBtn.textContent = '¿Ya tienes cuenta? Ingresa aquí';
    }
}

// Función para manejar el login
async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        currentUser = {
            id: data.userId,
            username: data.username
        };

        saveUserToLocalStorage(currentUser);
        updateUIForLoggedInUser();

        // Cerrar el modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
        modal.hide();

        showAlert('¡Bienvenido de nuevo!', false);
    } catch (error) {
        showAlert(error.message, true);
    }
}

// Función para manejar el registro
async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        showAlert('Las contraseñas no coinciden', true);
        return;
    }

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        // Cambiar al formulario de login
        toggleAuthForms();
        showAlert('Registro exitoso. Por favor, inicia sesión.', false);
    } catch (error) {
        showAlert(error.message, true);
    }
}

// Función para mostrar alertas
function showAlert(message, isError = false) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${isError ? 'danger' : 'success'} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Insertar la alerta al principio del contenedor principal
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);

    // Remover la alerta después de 5 segundos
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Función para formatear la fecha
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Función para cargar el leaderboard
async function loadLeaderboard() {
    const leaderboardBody = document.getElementById('leaderboardBody');
    if (!leaderboardBody) return;

    try {
        const response = await fetch('/api/leaderboard');
        const scores = await response.json();

        if (!response.ok) {
            throw new Error('Error al cargar el leaderboard');
        }

        leaderboardBody.innerHTML = scores.map((score, index) => {
            const position = index + 1;
            let medal = '';
            
            // Asignar medallas según la posición
            if (position === 1) {
                medal = '🥇';
            } else if (position === 2) {
                medal = '🥈';
            } else if (position === 3) {
                medal = '🥉';
            }
            
            // Asegurarnos de que score.score no sea null y convertirlo a número
            const puntuacion = score.score || 0;
            
            return `
                <tr class="leaderboard-row">
                    <td>
                        <span class="position-number">${position}</span>
                        ${medal}
                    </td>
                    <td>
                        <strong>${score.username}</strong>
                    </td>
                    <td>
                        <span class="badge bg-primary">${puntuacion.toLocaleString()} pts</span>
                    </td>
                </tr>
            `;
        }).join('');

        // Agregar animación a las filas
        const rows = leaderboardBody.querySelectorAll('.leaderboard-row');
        rows.forEach((row, index) => {
            row.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
        });
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al cargar el leaderboard', true);
    }
}

// Agregar animación CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .leaderboard-row {
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Función para verificar login y redirigir al juego
function checkLoginAndPlay(gameType) {
    if (!currentUser) {
        const loginRequiredModal = new bootstrap.Modal(document.getElementById('loginRequiredModal'));
        loginRequiredModal.show();
        return;
    }

    if (!isGameAvailable(gameType)) {
        showGameUnavailableModal(gameType);
        return;
    }

        // Verificar si el usuario ya ha jugado
        checkUserPlayed(currentUser.id, gameType);
}

// Función para verificar si el usuario ya jugó y redirigir
async function checkUserPlayed(userId, gameType) {
    try {
        const response = await fetch(`/api/user-played/${userId}/${gameType}`);
        const data = await response.json();

        if (data.hasPlayed) {
            // Mostrar el modal informativo
            const oneAttemptModal = new bootstrap.Modal(document.getElementById('oneAttemptModal'));
            
            // Personalizar el mensaje según el juego
            const gameNames = {
                'pregunta-explosiva': 'Pregunta Explosiva',
                'versiculo-secreto': 'Versículo Secreto',
                'quien-soy': '¿Quién Soy?'
            };
            
            document.getElementById('gameNameInModal').textContent = gameNames[gameType];
            oneAttemptModal.show();
        } else {
            // Redirigir al juego correspondiente
            const gameUrls = {
                'pregunta-explosiva': 'pregunta-explosiva.html',
                'versiculo-secreto': 'versiculo-secreto.html',
                'quien-soy': 'quien-soy.html'
            };
            window.location.href = gameUrls[gameType];
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al verificar el estado del juego', true);
    }
}

// Función para mostrar el modal de autenticación
function showAuthModal(mode = 'login') {
    // Ocultar el modal de login requerido si está visible
    const loginRequiredModal = bootstrap.Modal.getInstance(document.getElementById('loginRequiredModal'));
    if (loginRequiredModal) {
        loginRequiredModal.hide();
    }

    // Mostrar el modal de autenticación en el modo especificado
    const authModal = new bootstrap.Modal(document.getElementById('authModal'));
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleBtn = document.getElementById('toggleAuthMode');

    if (mode === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        toggleBtn.textContent = '¿No tienes cuenta? Regístrate aquí';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        toggleBtn.textContent = '¿Ya tienes cuenta? Ingresa aquí';
    }

    authModal.show();
} 

// Función para mostrar el modal de juego no disponible
function showGameUnavailableModal(gameType) {
    const message = getGameAvailabilityMessage(gameType);
    const gameNames = {
        'pregunta-explosiva': 'Pregunta Explosiva',
        'versiculo-secreto': 'Versículo Secreto',
        'quien-soy': '¿Quién Soy?'
    };

    const modalHtml = `
        <div class="modal fade" id="gameUnavailableModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content bg-primary text-light">
                    <div class="modal-header border-0">
                        <h5 class="modal-title">
                            <i class="fas fa-clock me-2"></i>Juego No Disponible
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body text-center py-4">
                        <div class="info-icon mb-4">
                            <i class="fas fa-hourglass-half fa-4x text-warning animate__animated animate__pulse animate__infinite"></i>
                        </div>
                        <h4 class="mb-3">${gameNames[gameType]}</h4>
                        <div class="explanation mb-4">
                            <p>${message}</p>
                        </div>
                        <button class="btn btn-warning" data-bs-dismiss="modal">
                            <i class="fas fa-gamepad me-2"></i>Explorar Otros Juegos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Eliminar el modal anterior si existe
    const existingModal = document.getElementById('gameUnavailableModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Agregar el nuevo modal al DOM
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Mostrar el modal
    const modal = new bootstrap.Modal(document.getElementById('gameUnavailableModal'));
    modal.show();
} 

// Función para actualizar el estado de disponibilidad de los juegos
function updateGameAvailability() {
    const games = ['pregunta-explosiva', 'versiculo-secreto', 'quien-soy'];
    const now = new Date();

    games.forEach(gameType => {
        const availabilityDiv = document.getElementById(`${gameType}-availability`);
        const gameButton = availabilityDiv?.parentElement.nextElementSibling;
        const schedule = gameSchedule[gameType];

        if (availabilityDiv && gameButton) {
            let status = '';
            let message = '';

            if (now < schedule.startDate) {
                status = 'coming-soon';
                message = `Disponible a partir del ${formatDateForDisplay(schedule.startDate)}`;
                gameButton.disabled = true;
            } else if (now >= schedule.endDate) {
                status = 'unavailable';
                message = 'Este juego ya no está disponible';
                gameButton.disabled = true;
            } else {
                status = 'available';
                message = `¡Disponible hasta el ${formatDateForDisplay(schedule.endDate)}!`;
                gameButton.disabled = false;
            }

            availabilityDiv.className = `game-availability ${status}`;
            availabilityDiv.innerHTML = `
                <small class="text-muted">
                    <i class="fas fa-calendar-alt me-1"></i>
                    ${message}
                </small>
            `;
        }
    });
} 